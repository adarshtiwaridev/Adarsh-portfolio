const STORAGE_KEY = "portfolio-theme";

/** Flip between the dark default and the light theme, persisting the choice. The toggle icon is pure CSS. */
export function toggleTheme() {
  const root = document.documentElement;
  const next = root.classList.contains("light") ? "dark" : "light";

  root.classList.remove("light", "dark");
  root.classList.add(next);
  root.style.colorScheme = next;

  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Storage can be blocked; the theme still applies for this visit.
  }
}

/** Runs before first paint to avoid a flash of the wrong theme. Dark unless the visitor chose light. */
export const themeScript = `(function(){try{var t=localStorage.getItem("${STORAGE_KEY}")==="light"?"light":"dark";var r=document.documentElement;r.classList.add(t);r.style.colorScheme=t;}catch(e){}})();`;
