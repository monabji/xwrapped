"use client";

import { useEffect, useState } from "react";
import { Check, Download, LinkIcon, Share } from "@/components/icons";

async function copyToClipboard(value: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    try {
      const input = document.createElement("textarea");
      input.value = value;
      input.style.position = "fixed";
      input.style.opacity = "0";
      document.body.appendChild(input);
      input.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(input);
      return ok;
    } catch {
      return false;
    }
  }
}

export function ShareActions({
  handle,
  url,
  shareText,
  version,
}: {
  handle: string;
  url: string;
  shareText: string;
  version?: string;
}) {
  const [copied, setCopied] = useState(false);
  const [shared, setShared] = useState(false);
  const [targetUrl, setTargetUrl] = useState(url);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setTargetUrl(window.location.href.split("#")[0]);
    }
  }, []);

  const intent = `https://x.com/intent/post?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(targetUrl)}`;
  const versionParam = version ? `&v=${encodeURIComponent(version)}` : "";

  async function onCopy() {
    const ok = await copyToClipboard(targetUrl);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  }

  async function onShare() {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title: `@${handle} on X Wrapped`, text: shareText, url: targetUrl });
        setShared(true);
        window.setTimeout(() => setShared(false), 2200);
        return;
      } catch {
        // User cancelled or share is unavailable; fall through to X intent.
      }
    }
    window.open(intent, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="grid gap-2 sm:grid-cols-2">
        <a
          href={`/api/card/${handle}?format=4x5&download=1${versionParam}`}
          download={`xwrapped-${handle}-4x5.png`}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-accent px-4 text-sm font-bold text-white transition-colors hover:bg-[#1a8cd8]"
        >
          <Download size={18} />
          Download 4:5
        </a>
        <a
          href={`/api/card/${handle}?format=9x16&download=1${versionParam}`}
          download={`xwrapped-${handle}-9x16.png`}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-line bg-white/[0.03] px-4 text-sm font-bold text-ink transition-colors hover:border-accent/50 hover:text-accent"
        >
          <Download size={18} />
          Download 9:16
        </a>
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        <button
          type="button"
          onClick={onShare}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-line bg-black px-4 text-sm font-semibold text-ink transition-colors hover:border-accent/50 hover:text-accent"
        >
          <Share size={17} />
          {shared ? "Shared" : "Share"}
        </button>
        <button
          type="button"
          onClick={onCopy}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-line bg-black px-4 text-sm font-semibold text-ink transition-colors hover:border-accent/50 hover:text-accent"
          aria-live="polite"
        >
          {copied ? <Check size={17} className="text-[#00BA7C]" /> : <LinkIcon size={17} />}
          {copied ? "Link copied" : "Copy link"}
        </button>
      </div>
    </div>
  );
}
