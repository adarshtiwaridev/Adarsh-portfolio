import { useEffect, useRef } from "react";
import { Search } from "lucide-react";

import { cn } from "@/lib/utils";
import type { CommandAction } from "@/types/home";

type CommandPaletteProps = {
  activeIndex: number;
  filteredActions: CommandAction[];
  onClose: () => void;
  onQueryChange: (value: string) => void;
  onSelect: (action: CommandAction) => void;
  query: string;
  setActiveIndex: (index: number) => void;
};

const kbd = "rounded border border-line bg-surface px-1.5 py-0.5 text-[11px]";

export function CommandPalette({
  activeIndex,
  filteredActions,
  onClose,
  onQueryChange,
  onSelect,
  query,
  setActiveIndex,
}: CommandPaletteProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <div
      className="palette-overlay fixed inset-0 z-50 flex items-start justify-center bg-bg/70 px-4 pt-[15vh]"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        className="palette-panel w-full max-w-xl overflow-hidden rounded-2xl border border-line-strong bg-surface shadow-[0_8px_24px_rgba(0,0,0,0.08)]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-line px-4 py-3">
          <Search size={18} aria-hidden="true" className="text-muted" />
          <label htmlFor="command-search" className="sr-only">
            Search commands
          </label>
          <input
            id="command-search"
            ref={inputRef}
            type="search"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Search sections and links"
            className="flex-1 bg-transparent text-base text-fg outline-none placeholder:text-muted"
          />
        </div>

        <ul role="listbox" aria-label="Command results" className="max-h-[50vh] overflow-y-auto p-2">
          {filteredActions.length === 0 ? (
            <li className="px-3 py-6 text-center text-sm text-muted">
              No results for &ldquo;{query}&rdquo;.
            </li>
          ) : (
            filteredActions.map((action, index) => (
              <li key={action.id} role="presentation">
                <button
                  type="button"
                  role="option"
                  aria-selected={activeIndex === index}
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => onSelect(action)}
                  className={cn(
                    "flex w-full flex-col rounded-lg px-3 py-2 text-left transition-colors duration-150",
                    activeIndex === index ? "bg-surface-2" : "hover:bg-surface-2",
                  )}
                >
                  <span className="text-sm font-medium">{action.label}</span>
                  <span className="text-[13px] text-muted">{action.description}</span>
                </button>
              </li>
            ))
          )}
        </ul>

        <div className="flex items-center gap-4 border-t border-line px-4 py-2 text-[13px] text-muted">
          <span>
            <kbd className={kbd}>↑</kbd> <kbd className={kbd}>↓</kbd> navigate
          </span>
          <span>
            <kbd className={kbd}>Enter</kbd> select
          </span>
          <span>
            <kbd className={kbd}>Esc</kbd> close
          </span>
        </div>
      </div>
    </div>
  );
}
