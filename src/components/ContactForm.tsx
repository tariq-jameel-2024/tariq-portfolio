"use client";

import { useRef, useState } from "react";
import { Send } from "lucide-react";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const CONTACT_EMAIL = "tariqjameel@xsypher.com";
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type FeedbackType = "success" | "error" | "notice";

type Feedback = {
  message: string;
  type: FeedbackType;
  fallbackHref?: string;
  fallbackSuffix?: string;
};

function mailtoHref(
  name: string,
  email: string,
  project: string,
  message: string,
): string {
  const subject = encodeURIComponent(
    `Portfolio Inquiry: ${project} — from ${name}`,
  );
  const body = encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\nProject Type: ${project}\n\n${message}`,
  );
  return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
}

export default function ContactForm() {
  const formRef = useRef<HTMLFormElement | null>(null);
  const nameRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const projectRef = useRef<HTMLSelectElement | null>(null);
  const messageRef = useRef<HTMLTextAreaElement | null>(null);
  const botcheckRef = useRef<HTMLInputElement | null>(null);

  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [sending, setSending] = useState(false);

  const feedbackColor =
    feedback?.type === "success"
      ? "text-lime-400"
      : feedback?.type === "notice"
        ? "text-amber-400"
        : "text-rose-400";

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const name = nameRef.current?.value.trim() ?? "";
    const email = emailRef.current?.value.trim() ?? "";
    const project = projectRef.current?.value ?? "";
    const message = messageRef.current?.value.trim() ?? "";
    const botcheck = botcheckRef.current?.checked ?? false;

    if (name.length < 2) {
      setFeedback({
        message: "Please enter your name using at least 2 characters.",
        type: "error",
      });
      return;
    }
    if (!EMAIL_PATTERN.test(email)) {
      setFeedback({
        message: "Please enter a valid email address.",
        type: "error",
      });
      return;
    }
    if (message.length < 10) {
      setFeedback({
        message: "Please enter a message with at least 10 characters.",
        type: "error",
      });
      return;
    }

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
    if (
      !accessKey ||
      accessKey === "your_web3forms_access_key_here" ||
      accessKey === "YOUR_WEB3FORMS_ACCESS_KEY"
    ) {
      setFeedback({
        message: "The contact form is not configured yet.",
        type: "notice",
        fallbackHref: mailtoHref(name, email, project, message),
        fallbackSuffix: `to send this inquiry directly to ${CONTACT_EMAIL}.`,
      });
      return;
    }

    setSending(true);
    setFeedback({ message: "Sending your message...", type: "notice" });

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `Portfolio Inquiry: ${project} — from ${name}`,
          from_name: name,
          name,
          email,
          project_type: project,
          message,
          botcheck,
        }),
      });

      const data: { success?: boolean } = await response.json();
      if (response.ok && data.success === true) {
        formRef.current?.reset();
        setFeedback({
          message: "Message sent successfully. Thank you for reaching out!",
          type: "success",
        });
      } else {
        setFeedback({
          message: "Your message was not sent.",
          type: "error",
          fallbackHref: mailtoHref(name, email, project, message),
          fallbackSuffix: "to send it directly.",
        });
      }
    } catch {
      setFeedback({
        message:
          "Your message was not sent because a network or connection error occurred.",
        type: "error",
        fallbackHref: mailtoHref(name, email, project, message),
        fallbackSuffix: "to try again.",
      });
    } finally {
      setSending(false);
    }
  }

  return (
    <form
      id="contactForm"
      ref={formRef}
      onSubmit={onSubmit}
      className="reveal-right lg:col-span-7 surface-card rounded-2xl p-6 sm:p-8 space-y-5"
      noValidate
    >
      <input
        ref={botcheckRef}
        type="checkbox"
        name="botcheck"
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contactName"
            className="block text-xs font-medium uppercase tracking-wider text-sub mb-2"
          >
            Your Name
          </label>
          <input
            id="contactName"
            ref={nameRef}
            type="text"
            required
            placeholder="e.g. Ali Khan"
            className="w-full px-4 py-3 rounded-xl bg-black/30 border border-theme text-sm text-main focus:outline-none focus:border-lime-400 transition-colors"
          />
        </div>
        <div>
          <label
            htmlFor="contactEmail"
            className="block text-xs font-medium uppercase tracking-wider text-sub mb-2"
          >
            Email Address
          </label>
          <input
            id="contactEmail"
            ref={emailRef}
            type="email"
            required
            placeholder="you@example.com"
            className="w-full px-4 py-3 rounded-xl bg-black/30 border border-theme text-sm text-main focus:outline-none focus:border-lime-400 transition-colors"
          />
        </div>
      </div>
      <div>
        <label
          htmlFor="contactProject"
          className="block text-xs font-medium uppercase tracking-wider text-sub mb-2"
        >
          Project Type
        </label>
        <select
          id="contactProject"
          ref={projectRef}
          defaultValue="Full-Stack Web Application"
          className="w-full px-4 py-3 rounded-xl bg-[#0e0e11] border border-theme text-sm text-main focus:outline-none focus:border-lime-400 transition-colors"
        >
          <option value="Full-Stack Web Application">
            Full-Stack Web Application
          </option>
          <option value="AI Systems & Security Hardening">
            AI Systems &amp; Security Hardening
          </option>
          <option value="Python Backend & Automation">
            Python Backend &amp; Automation
          </option>
          <option value="Engineering Role / Technical Consulting">
            Engineering Role / Technical Consulting
          </option>
          <option value="xSypher Editorial / Partnership">
            xSypher Editorial / Partnership
          </option>
        </select>
      </div>
      <div>
        <label
          htmlFor="contactMessage"
          className="block text-xs font-medium uppercase tracking-wider text-sub mb-2"
        >
          Message
        </label>
        <textarea
          id="contactMessage"
          ref={messageRef}
          rows={4}
          required
          placeholder="Tell me about your project timeline and goals..."
          className="w-full px-4 py-3 rounded-xl bg-black/30 border border-theme text-sm text-main focus:outline-none focus:border-lime-400 transition-colors resize-none"
        />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p
          id="formFeedback"
          className={`text-xs ${feedbackColor} ${feedback ? "" : "hidden"}`}
          aria-live="polite"
        >
          {feedback ? (
            <>
              {feedback.message}{" "}
              {feedback.fallbackHref ? (
                <a
                  href={feedback.fallbackHref}
                  className="underline underline-offset-2 hover:opacity-80"
                >
                  Open email fallback
                </a>
              ) : null}{" "}
              {feedback.fallbackSuffix ?? ""}
            </>
          ) : null}
        </p>
        <button
          id="contactSubmit"
          type="submit"
          disabled={sending}
          className="magnetic-btn ml-auto inline-flex items-center gap-2 px-6 py-3 rounded-full bg-lime-400 text-black font-semibold text-xs tracking-wide hover:bg-lime-300 transition-colors disabled:cursor-not-allowed disabled:opacity-70"
        >
          <span id="contactSubmitLabel">
            {sending ? "Sending..." : "Send Message"}
          </span>
          <Send className="w-3.5 h-3.5" />
        </button>
      </div>
    </form>
  );
}
