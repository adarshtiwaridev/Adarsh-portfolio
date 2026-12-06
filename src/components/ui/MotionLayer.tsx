import { useEffect, useRef } from "react";

/**
 * Pointer-driven motion for the whole page, via event delegation (no per-component state):
 *  - cursor ring that follows the pointer and grows over interactive elements
 *  - a soft light that trails the pointer behind the content
 *  - [data-spotlight]: card highlight + border glow at the pointer position
 *  - [data-tilt]: element tilts toward the pointer
 *  - [data-magnetic]: element pulls slightly toward the pointer
 *  - [data-count]: numbers count up the first time they scroll into view
 * Fine pointers only (mouse/trackpad). Reduced motion keeps only the static highlight.
 */
export function MotionLayer() {
  const ring = useRef<HTMLDivElement>(null);
  const light = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stopCount = countUp(reduce);
    const stopStagger = staggerIn(reduce);
    const stopScrollEffects = () => {
      stopCount();
      stopStagger();
    };

    if (!window.matchMedia("(pointer: fine)").matches) return stopScrollEffects;

    const root = document.documentElement;
    root.classList.add("has-cursor");

    let x = -100;
    let y = -100;
    let ringX = x;
    let ringY = y;
    let lightX = x;
    let lightY = y;
    let frame = 0;
    let tilted: HTMLElement | null = null;
    let magnet: HTMLElement | null = null;

    const render = () => {
      const follow = reduce ? 1 : 0.2;
      ringX += (x - ringX) * follow;
      ringY += (y - ringY) * follow;
      lightX += (x - lightX) * (reduce ? 1 : 0.08);
      lightY += (y - lightY) * (reduce ? 1 : 0.08);

      if (ring.current) ring.current.style.transform = `translate3d(${ringX - 16}px, ${ringY - 16}px, 0)`;
      if (light.current) light.current.style.transform = `translate3d(${lightX - 360}px, ${lightY - 360}px, 0)`;

      const settled = Math.abs(x - ringX) < 0.1 && Math.abs(x - lightX) < 0.1 && Math.abs(y - lightY) < 0.1;
      frame = settled ? 0 : requestAnimationFrame(render);
    };

    const release = (el: HTMLElement | null, kind: "tilt" | "magnet") => {
      if (!el) return;
      if (kind === "tilt") {
        el.style.removeProperty("--tilt-x");
        el.style.removeProperty("--tilt-y");
      } else {
        el.style.translate = "";
      }
    };

    const onMove = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      ring.current?.classList.add("is-visible");
      if (!frame) frame = requestAnimationFrame(render);

      const target = event.target instanceof Element ? event.target : null;
      if (!target) return;

      ring.current?.classList.toggle(
        "is-active",
        Boolean(target.closest("a, button, input, textarea, label, [role='option']")),
      );

      const spot = target.closest<HTMLElement>("[data-spotlight]");
      if (spot) {
        const box = spot.getBoundingClientRect();
        spot.style.setProperty("--sx", `${x - box.left}px`);
        spot.style.setProperty("--sy", `${y - box.top}px`);
      }

      if (reduce) return;

      const tilt = target.closest<HTMLElement>("[data-tilt]");
      if (tilted !== tilt) release(tilted, "tilt");
      tilted = tilt;
      if (tilt) {
        const box = tilt.getBoundingClientRect();
        const px = (x - box.left) / box.width - 0.5;
        const py = (y - box.top) / box.height - 0.5;
        tilt.style.setProperty("--tilt-x", `${(-py * 6).toFixed(2)}deg`);
        tilt.style.setProperty("--tilt-y", `${(px * 8).toFixed(2)}deg`);
      }

      const pull = target.closest<HTMLElement>("[data-magnetic]");
      if (magnet !== pull) release(magnet, "magnet");
      magnet = pull;
      if (pull) {
        const box = pull.getBoundingClientRect();
        const dx = x - (box.left + box.width / 2);
        const dy = y - (box.top + box.height / 2);
        pull.style.translate = `${(dx * 0.18).toFixed(1)}px ${(dy * 0.3).toFixed(1)}px`;
      }
    };

    const onLeave = () => {
      ring.current?.classList.remove("is-visible");
      release(tilted, "tilt");
      release(magnet, "magnet");
      tilted = null;
      magnet = null;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      stopScrollEffects();
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      root.classList.remove("has-cursor");
    };
  }, []);

  return (
    <>
      <div ref={light} aria-hidden="true" className="cursor-light" />
      <div ref={ring} aria-hidden="true" className="cursor-ring" />
    </>
  );
}

/** Counts "180+" up from 0 the first time each [data-count] element enters the viewport. */
function countUp(reduce: boolean) {
  const elements = document.querySelectorAll<HTMLElement>("[data-count]");
  if (reduce || elements.length === 0 || !("IntersectionObserver" in window)) return () => {};

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);

        const el = entry.target as HTMLElement;
        const match = /^(\d+)(.*)$/.exec(el.textContent ?? "");
        if (!match) continue;

        const end = Number(match[1]);
        const suffix = match[2];
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min((now - start) / 1100, 1);
          const eased = 1 - (1 - t) ** 3;
          el.textContent = `${Math.round(end * eased)}${suffix}`;
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    },
    { threshold: 0.6 },
  );

  elements.forEach((el) => observer.observe(el));
  return () => observer.disconnect();
}

/**
 * Hides each [data-stagger] container below the fold (.stagger-wait) and reveals it as it scrolls
 * into view, so its children animate in. Never hides anything already on screen, and a container
 * React re-creates later has no .stagger-wait, so content can't get stuck invisible.
 */
function staggerIn(reduce: boolean) {
  const containers = document.querySelectorAll<HTMLElement>("[data-stagger]");
  if (reduce || containers.length === 0 || !("IntersectionObserver" in window)) return () => {};

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.remove("stagger-wait");
        observer.unobserve(entry.target);
      }
    },
    { threshold: 0.1 },
  );

  containers.forEach((el) => {
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.classList.add("stagger-wait");
    observer.observe(el);
  });

  return () => {
    observer.disconnect();
    containers.forEach((el) => el.classList.remove("stagger-wait"));
  };
}
