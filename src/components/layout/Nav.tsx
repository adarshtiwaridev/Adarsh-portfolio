import { Command, Moon, Sun } from "lucide-react";

import { buttonSecondary } from "@/components/ui/styles";
import { toggleTheme } from "@/hooks/use-theme";
import type { NavItem } from "@/types/home";

type NavProps = {
  name: string;
  navigation: NavItem[];
  onOpenCommandPalette: () => void;
  resumeHref: string;
};

const iconButton =
  "inline-flex size-9 items-center justify-center rounded-md border border-line-strong text-fg transition-colors duration-150 hover:bg-surface-2";

const navLink =
  "relative rounded-md px-2 py-1 text-sm text-muted transition-colors duration-150 after:absolute after:inset-x-2 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-300 after:ease-(--ease) hover:text-fg hover:after:scale-x-100";

export function Nav({ name, navigation, onOpenCommandPalette, resumeHref }: NavProps) {
  return (
    <header className="glass sticky top-0 z-40 border-x-0 border-t-0">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#top" className="font-display text-lg font-semibold tracking-tight">
          {name}
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-2 md:flex">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} className={navLink}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={resumeHref}
            target="_blank"
            rel="noreferrer"
            className={`${buttonSecondary} h-9 py-0`}
          >
            Resume
          </a>
          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open command palette (Ctrl+K)"
            className={`${iconButton} hidden sm:inline-flex`}
          >
            <Command size={16} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle light and dark theme"
            className={iconButton}
          >
            <Moon size={16} aria-hidden="true" className="theme-icon-moon" />
            <Sun size={16} aria-hidden="true" className="theme-icon-sun" />
          </button>
        </div>
      </div>

      {/* Phone: section links sit in a scrollable row instead of a JS menu. */}
      <nav
        aria-label="Sections"
        className="flex gap-1 overflow-x-auto border-t border-line px-3 py-1 md:hidden"
      >
        {navigation.map((item) => (
          <a key={item.href} href={item.href} className={`${navLink} shrink-0`}>
            {item.label}
          </a>
        ))}
      </nav>

      {/* Reading progress, driven by scroll position in CSS (hidden where unsupported or reduced motion). */}
      <div aria-hidden="true" className="scroll-progress absolute inset-x-0 -bottom-px h-px bg-accent" />
    </header>
  );
}
