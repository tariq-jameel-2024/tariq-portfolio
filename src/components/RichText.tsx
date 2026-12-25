import { Fragment, type ReactNode } from "react";

// Renders the small, trusted HTML subset used by TJ AI's authored replies:
// <strong>, <br>, <code> and <a href="...">. Anything else is shown as text.
// No user-provided string is ever interpreted as markup.

type Frame = {
  tag: string;
  children: ReactNode[];
  href?: string;
  external?: boolean;
  download?: string;
};

const HREF_RE = /href="([^"]*)"/i;
const DOWNLOAD_RE = /download="([A-Za-z0-9._-]+)"/i;

function isSafeHref(href: string): boolean {
  return (
    href.startsWith("https://") ||
    href.startsWith("http://") ||
    href.startsWith("mailto:") ||
    href.startsWith("/")
  );
}

function renderFrame(frame: Frame, key: number): ReactNode {
  const children = frame.children.map((child, index) => (
    <Fragment key={index}>{child}</Fragment>
  ));
  switch (frame.tag) {
    case "strong":
      return <strong key={key}>{children}</strong>;
    case "code":
      return <code key={key}>{children}</code>;
    case "a": {
      const href = frame.href && isSafeHref(frame.href) ? frame.href : "#";
      const newTab = Boolean(frame.external || frame.download);
      return (
        <a
          key={key}
          href={href}
          download={frame.download}
          target={newTab ? "_blank" : undefined}
          rel={newTab ? "noopener noreferrer" : undefined}
          className="text-lime-400 underline underline-offset-2 hover:text-lime-300"
        >
          {children}
        </a>
      );
    }
    default:
      return <span key={key}>{children}</span>;
  }
}

export default function RichText({ html }: { html: string }) {
  const root: Frame = { tag: "root", children: [] };
  const stack: Frame[] = [root];
  let lastIndex = 0;
  let key = 0;
  let match: RegExpExecArray | null;
  // Fresh regex per render: avoids mutating shared `lastIndex` state.
  const tagRe = /<(\/?)(strong|br|code|a)(\s[^>]*)?>/gi;

  const pushText = (text: string) => {
    if (!text) return;
    stack[stack.length - 1].children.push(text);
  };

  while ((match = tagRe.exec(html)) !== null) {
    const [full, closing, rawTag, attrs] = match;
    pushText(html.slice(lastIndex, match.index));
    lastIndex = tagRe.lastIndex;
    const tag = rawTag.toLowerCase();

    if (tag === "br" && !closing) {
      stack[stack.length - 1].children.push(<br key={`br-${key++}`} />);
      continue;
    }

    if (!closing) {
      const frame: Frame = { tag, children: [] };
      if (tag === "a" && attrs) {
        const hrefMatch = attrs.match(HREF_RE);
        frame.href = hrefMatch?.[1];
        frame.external = Boolean(frame.href?.startsWith("http"));
        frame.download = attrs.match(DOWNLOAD_RE)?.[1];
      }
      stack.push(frame);
      continue;
    }

    // Closing tag: unwind to the matching frame, keeping malformed input safe.
    const frame = stack.pop();
    if (!frame) continue;
    const rendered = renderFrame(frame, key++);
    stack[stack.length - 1].children.push(rendered);
    if (frame.tag !== tag && full) {
      // Mismatched close tag: the popped content is still preserved above.
      continue;
    }
  }

  pushText(html.slice(lastIndex));
  while (stack.length > 1) {
    const frame = stack.pop();
    if (!frame) break;
    stack[stack.length - 1].children.push(renderFrame(frame, key++));
  }

  return <>{root.children}</>;
}
