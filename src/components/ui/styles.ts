const base =
  "inline-flex h-11 items-center justify-center gap-2 rounded-md px-5 text-[15px] font-medium transition-[transform,background-color,border-color,opacity] duration-150 ease-(--ease) active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 disabled:active:scale-100";

/** Accent-filled button. Used for the one main action in a view. */
export const buttonPrimary = `${base} bg-accent text-accent-fg hover:opacity-90`;

/** Bordered neutral button. */
export const buttonSecondary = `${base} border border-line-strong text-fg hover:border-fg/40 hover:bg-surface-2`;

/** Inline text link in the accent colour. */
export const textLink =
  "font-medium text-accent underline decoration-accent/30 underline-offset-4 transition-colors duration-150 hover:decoration-accent";
