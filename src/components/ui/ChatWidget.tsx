import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { MessageCircle, Phone, Send, X } from "lucide-react";

import { answer, suggestedQuestions } from "@/lib/career-bot";
import { cn } from "@/lib/utils";

type Message = { id: number; from: "bot" | "you"; text: string };

type ChatWidgetProps = {
  name: string;
  /** Digits with country code; hides the WhatsApp button when missing. */
  whatsapp?: string;
};

const greeting = (name: string) =>
  `Hi, I'm ${name.split(" ")[0]}'s career assistant. Ask about his experience, projects, skills or how to reach him.`;

/** Floating WhatsApp link + a rule-based career chatbot (answers come only from the portfolio data). */
export function ChatWidget({ name, whatsapp }: ChatWidgetProps) {
  const [open, setOpen] = useState(false);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([{ id: 0, from: "bot", text: greeting(name) }]);
  const nextId = useRef(1);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const ask = (question: string) => {
    const text = question.trim();
    if (!text || typing) return;

    setMessages((current) => [...current, { id: nextId.current++, from: "you", text }]);
    setInput("");
    setTyping(true);
    // A short pause so the reply reads as a response, not a page jump.
    timer.current = setTimeout(() => {
      setMessages((current) => [...current, { id: nextId.current++, from: "bot", text: answer(text) }]);
      setTyping(false);
    }, 550);
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    ask(input);
  };

  const waHref = whatsapp
    ? `https://wa.me/${whatsapp}?text=${encodeURIComponent(`Hi ${name.split(" ")[0]}, I saw your portfolio and`)}`
    : null;

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {open ? (
        <section
          role="dialog"
          aria-label="Career assistant"
          className="chat-panel glass flex h-[min(560px,calc(100svh-7rem))] w-[min(380px,calc(100vw-2rem))] origin-bottom-right flex-col overflow-hidden rounded-2xl shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)]"
        >
          <header className="flex items-start justify-between gap-3 border-b border-line px-5 py-4">
            <div>
              <p className="font-display text-lg font-semibold">Ask about {name.split(" ")[0]}</p>
              <p className="flex items-center gap-2 text-[13px] text-muted">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-ok" />
                Answers from this portfolio only
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="inline-flex size-9 items-center justify-center rounded-md text-muted transition-colors duration-150 hover:bg-surface-2 hover:text-fg"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </header>

          <div ref={listRef} aria-live="polite" className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
            {messages.map((message) => (
              <p
                key={message.id}
                className={cn(
                  "chat-msg max-w-[88%] whitespace-pre-line break-words rounded-2xl px-4 py-2.5 text-[15px] leading-relaxed",
                  message.from === "bot"
                    ? "rounded-bl-md bg-surface-2 text-fg"
                    : "ml-auto rounded-br-md bg-accent text-accent-fg",
                )}
              >
                <span className="sr-only">{message.from === "bot" ? "Assistant: " : "You: "}</span>
                {message.text}
              </p>
            ))}
            {typing ? (
              <p className="flex w-fit gap-1 rounded-2xl rounded-bl-md bg-surface-2 px-4 py-3.5">
                <span className="sr-only">Assistant is typing</span>
                <span aria-hidden="true" className="typing-dot" />
                <span aria-hidden="true" className="typing-dot [animation-delay:150ms]" />
                <span aria-hidden="true" className="typing-dot [animation-delay:300ms]" />
              </p>
            ) : null}
          </div>

          {messages.length <= 2 ? (
            <ul aria-label="Suggested questions" className="flex flex-wrap gap-2 px-4 pb-3">
              {suggestedQuestions.map((question) => (
                <li key={question}>
                  <button
                    type="button"
                    onClick={() => ask(question)}
                    className="rounded-full border border-line-strong px-3 py-1.5 text-[13px] text-muted transition-colors duration-150 hover:border-accent hover:text-fg"
                  >
                    {question}
                  </button>
                </li>
              ))}
            </ul>
          ) : null}

          <form onSubmit={onSubmit} className="flex items-center gap-2 border-t border-line p-3">
            <label htmlFor="chat-input" className="sr-only">
              Ask a question about {name}
            </label>
            <input
              id="chat-input"
              ref={inputRef}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask about experience, projects…"
              autoComplete="off"
              maxLength={200}
              className="h-11 min-w-0 flex-1 rounded-lg border border-line-strong bg-bg px-3 text-[15px] text-fg placeholder:text-muted/60 focus-visible:border-accent focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-accent/25"
            />
            <button
              type="submit"
              aria-label="Send question"
              disabled={!input.trim() || typing}
              className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-fg transition-[opacity,scale] duration-150 active:scale-95 disabled:opacity-40"
            >
              <Send size={16} aria-hidden="true" />
            </button>
          </form>
        </section>
      ) : null}

      <div className="flex items-center gap-3">
        {waHref ? (
          <a
            href={waHref}
            target="_blank"
            rel="noreferrer"
            aria-label="Chat on WhatsApp (opens in a new tab)"
            className="fab-in inline-flex h-12 items-center gap-2 rounded-full bg-[#25d366] px-4 font-medium text-[#0b3d1f] shadow-[0_12px_30px_-8px_rgba(37,211,102,0.55)] transition-[translate,scale] duration-200 hover:-translate-y-0.5 active:scale-95"
          >
            <Phone size={18} aria-hidden="true" />
            <span className="hidden sm:inline">WhatsApp</span>
          </a>
        ) : null}
        <button
          ref={toggleRef}
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-label={open ? "Close career assistant" : "Open career assistant"}
          className="fab-in relative inline-flex size-14 items-center justify-center rounded-full bg-accent text-accent-fg shadow-[0_12px_30px_-8px_var(--accent)] transition-[translate,scale] duration-200 hover:-translate-y-0.5 active:scale-95"
        >
          {open ? <X size={22} aria-hidden="true" /> : <MessageCircle size={22} aria-hidden="true" />}
          {!open ? <span aria-hidden="true" className="fab-ping absolute inset-0 rounded-full" /> : null}
        </button>
      </div>
    </div>
  );
}
