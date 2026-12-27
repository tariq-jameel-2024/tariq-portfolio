"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUp, Sparkles, X } from "lucide-react";
import { getAiReply } from "@/lib/ai";
import { trapFocus } from "@/lib/focusTrap";
import { lockScroll, unlockScroll } from "@/lib/scrollLock";
import RichText from "@/components/RichText";

const INITIAL_WELCOME =
  "Salam! I'm <strong>TJ AI</strong>. Ask me anything about Tariq Jameel — a <strong>Computer Engineer</strong> specializing in <strong>Full-Stack Product Engineering</strong> and <strong>Linux & AI Systems Security</strong>, <strong>Co-Founder & Editor-in-Chief at xSypher</strong> (<a href=\"https://xsypher.com\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"text-lime-400 underline underline-offset-2\">xsypher.com</a>) and <strong>Creator of SyscallAegis Labs</strong>. Ask about projects, publications, internships, tech stack, or how to hire him.";
const CLEARED_WELCOME =
  "Salam! I'm TJ AI. Ask about Tariq Jameel — Computer Engineer specializing in Full-Stack Product Engineering and Linux & AI Systems Security, Co-Founder & Editor-in-Chief at xSypher (xsypher.com), and Creator of SyscallAegis Labs.";

const QUICK_PROMPTS = [
  { label: "About Tariq", question: "Tell me about Tariq" },
  { label: "Projects", question: "What projects has Tariq built?" },
  {
    label: "Publications",
    question: "Tell me about Tariq's publications and articles at xSypher",
  },
  { label: "SyscallAegis", question: "Tell me about SyscallAegis Labs" },
  { label: "Tech Stack", question: "What is Tariq's tech stack?" },
  { label: "Contact", question: "How can I contact Tariq?" },
];

type ChatMessage =
  | { id: number; kind: "user"; text: string }
  | { id: number; kind: "assistant"; html: string; className: string }
  | { id: number; kind: "typing" };

const ASSISTANT_CLASS = "p-3 rounded-xl bg-white/5 border border-theme text-main mr-4";
const WELCOME_CLASS = "p-3 rounded-xl bg-white/5 border border-theme text-main";
const TYPING_CLASS =
  "ai-typing p-3 rounded-xl bg-white/5 border border-theme text-main mr-4";
const USER_CLASS = "p-3 rounded-xl bg-lime-400 text-black ml-8 font-medium";

function isProjectModalOpen(): boolean {
  const modal = document.getElementById("projectModal");
  return Boolean(modal) && !modal?.classList.contains("hidden");
}

export default function AiAssistant() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 0, kind: "assistant", html: INITIAL_WELCOME, className: WELCOME_CLASS },
  ]);
  const [input, setInput] = useState("");

  const openRef = useRef(false);
  const launcherRef = useRef<HTMLButtonElement | null>(null);
  const drawerRef = useRef<HTMLElement | null>(null);
  const messagesRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);
  const lockedRef = useRef(false);
  const idRef = useRef(1);
  const timersRef = useRef<Set<ReturnType<typeof setTimeout>>>(new Set());
  const previousPathRef = useRef(pathname);

  function lock() {
    if (!lockedRef.current) {
      lockScroll();
      lockedRef.current = true;
    }
  }

  function unlock() {
    if (lockedRef.current) {
      unlockScroll();
      lockedRef.current = false;
    }
  }

  function setDrawer(shouldOpen: boolean, opener?: HTMLElement | null) {
    if (shouldOpen) {
      if (openRef.current) return;
      openRef.current = true;
      lastFocusedRef.current =
        opener ??
        (document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null);
      setOpen(true);
      lock();
      return;
    }

    if (!openRef.current) return;
    openRef.current = false;
    setOpen(false);
    unlock();
    const target = lastFocusedRef.current;
    lastFocusedRef.current = null;
    if (target && document.contains(target)) target.focus();
  }

  // Focus the composer when the drawer opens.
  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  // The original site reloads on navigation, which resets the drawer.
  useEffect(() => {
    if (previousPathRef.current === pathname) return;
    previousPathRef.current = pathname;
    if (openRef.current) {
      openRef.current = false;
      setOpen(false);
      unlock();
      lastFocusedRef.current = null;
    }
  }, [pathname]);

  // "Ask TJ AI" buttons elsewhere on the page open the drawer.
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const opener = target.closest("#openAiFromIntro");
      if (opener instanceof HTMLElement) setDrawer(true, opener);
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Allow other UI (e.g. search modal) to open TJ AI and optionally ask a question.
  useEffect(() => {
    function onOpen(event: Event) {
      const detail = (event as CustomEvent<{ query?: string }>).detail;
      setDrawer(true);
      const q = detail?.query?.trim();
      if (q) {
        window.setTimeout(() => handleAiQuery(q), 80);
      }
    }
    window.addEventListener("tjai:open", onOpen as EventListener);
    return () => window.removeEventListener("tjai:open", onOpen as EventListener);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Escape to close + focus trap, matching the original behavior.
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        if (isProjectModalOpen()) return;
        if (openRef.current) setDrawer(false);
        return;
      }
      if (event.key !== "Tab") return;
      if (isProjectModalOpen()) return;
      if (openRef.current) trapFocus(drawerRef.current, event);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keep the message list scrolled to the newest message.
  useEffect(() => {
    const el = messagesRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages]);

  // Clear pending reply timers and release the lock on unmount.
  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((timer) => clearTimeout(timer));
      timers.clear();
      if (lockedRef.current) {
        unlockScroll();
        lockedRef.current = false;
      }
    };
  }, []);

  function handleAiQuery(q: string) {
    const trimmed = q.trim();
    if (!trimmed) return;

    const typingId = idRef.current++;
    setMessages((current) => [
      ...current,
      { id: idRef.current++, kind: "user", text: trimmed },
      { id: typingId, kind: "typing" },
    ]);

    const delay = 250 + Math.floor(Math.random() * 101);
    const timer = setTimeout(() => {
      timersRef.current.delete(timer);
      setMessages((current) =>
        current.map((message) =>
          message.id === typingId
            ? {
                id: typingId,
                kind: "assistant",
                html: getAiReply(trimmed),
                className: ASSISTANT_CLASS,
              }
            : message,
        ),
      );
    }, delay);
    timersRef.current.add(timer);
  }

  function clearChat() {
    setMessages([
      {
        id: idRef.current++,
        kind: "assistant",
        html: CLEARED_WELCOME,
        className: WELCOME_CLASS,
      },
    ]);
    setInput("");
    inputRef.current?.focus();
  }

  return (
    <>
      <button
        id="tj-ai-launcher"
        ref={launcherRef}
        type="button"
        aria-label="Open TJ AI Assistant"
        aria-expanded={open}
        aria-controls="aiDrawer"
        onClick={() => setDrawer(!openRef.current, launcherRef.current)}
        className="tj-ai-launcher fixed z-50 inline-flex items-center justify-center sm:justify-start gap-2.5 rounded-full bg-[#101812] border border-lime-400/60 text-lime-300 hover:border-lime-300 hover:scale-105 transition-all text-xs font-medium"
      >
        <span className="tj-ai-launcher-dot w-2.5 h-2.5 rounded-full bg-lime-400 animate-pulse" />
        <span className="hidden sm:inline">Ask TJ AI...</span>
        <Sparkles className="tj-ai-launcher-icon w-3.5 h-3.5 text-lime-400" />
      </button>

      <aside
        id="aiDrawer"
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="TJ AI Assistant"
        className={`fixed bottom-20 right-5 z-50 w-[calc(100vw-2.5rem)] max-w-sm rounded-2xl surface-card shadow-2xl overflow-hidden flex-col border border-lime-400/30 ${
          open ? "is-open" : "hidden"
        }`}
      >
        <div className="px-4 py-3.5 border-b border-theme flex items-center justify-between bg-lime-400/10">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-lime-400" />
            <div>
              <p className="text-xs font-semibold text-main">TJ AI Assistant</p>
              <p className="text-[10px] text-sub">
                Computer Engineer · Full-Stack &amp; Linux/AI Systems Security
              </p>
            </div>
          </div>
          <button
            id="closeAiDrawer"
            type="button"
            aria-label="Close TJ AI"
            onClick={() => setDrawer(false)}
            className="w-7 h-7 rounded-full flex items-center justify-center text-sub hover:text-main hover:bg-white/10"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div
          id="aiMessages"
          ref={messagesRef}
          className="p-4 space-y-3 overflow-y-auto flex-1 text-xs leading-relaxed"
          aria-live="polite"
        >
          {messages.map((message) => {
            if (message.kind === "user") {
              return (
                <div key={message.id} className={USER_CLASS}>
                  {message.text}
                </div>
              );
            }
            if (message.kind === "typing") {
              return (
                <div
                  key={message.id}
                  className={TYPING_CLASS}
                  aria-label="TJ AI is typing"
                >
                  <span />
                  <span />
                  <span />
                </div>
              );
            }
            return (
              <div key={message.id} className={message.className}>
                <RichText html={message.html} />
              </div>
            );
          })}
        </div>

        <div className="px-4 py-2 flex flex-wrap gap-1.5 border-t border-theme">
          {QUICK_PROMPTS.map((prompt) => (
            <button
              key={prompt.label}
              type="button"
              data-q={prompt.question}
              onClick={() => handleAiQuery(prompt.question)}
              className="ai-chip px-2.5 py-1 rounded-full text-[10px] border border-theme text-sub hover:text-main hover:border-lime-400/60"
            >
              {prompt.label}
            </button>
          ))}
          <button
            id="clearAiChat"
            type="button"
            onClick={clearChat}
            className="ml-auto px-2.5 py-1 rounded-full text-[10px] border border-rose-500/30 text-rose-400 hover:border-rose-400/70"
          >
            Clear Chat
          </button>
        </div>

        <form
          id="aiForm"
          onSubmit={(event) => {
            event.preventDefault();
            handleAiQuery(input);
            setInput("");
          }}
          className="p-3 border-t border-theme flex items-center gap-2"
        >
          <input
            id="aiInput"
            ref={inputRef}
            type="text"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            aria-label="Ask TJ AI a question"
            placeholder="Type a question..."
            className="flex-1 px-3 py-2 rounded-xl bg-black/30 border border-theme text-xs text-main focus:outline-none focus:border-lime-400"
          />
          <button
            type="submit"
            aria-label="Send question"
            className="w-8 h-8 rounded-xl bg-lime-400 text-black flex items-center justify-center hover:bg-lime-300 shrink-0"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </form>
      </aside>
    </>
  );
}
