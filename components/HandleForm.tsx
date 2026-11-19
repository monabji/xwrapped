"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { normalizeHandle } from "@/lib/x/handle";
import { ArrowRight } from "@/components/icons";

const RECENT_KEY = "xwrapped:recent";
const MAX_RECENT = 5;

export function rememberHandle(handle: string) {
  try {
    const raw = window.localStorage.getItem(RECENT_KEY);
    const list: string[] = raw ? JSON.parse(raw) : [];
    const next = [handle, ...list.filter((item) => item !== handle)].slice(0, MAX_RECENT);
    window.localStorage.setItem(RECENT_KEY, JSON.stringify(next));
  } catch {
    // Private mode or a full quota should never block a lookup.
  }
}

export function HandleForm({
  autoFocus = false,
  compact = false,
  id = "handle",
}: {
  autoFocus?: boolean;
  compact?: boolean;
  id?: string;
}) {
  const router = useRouter();
  const [value, setValue] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (autoFocus) inputRef.current?.focus();
  }, [autoFocus]);

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const handle = normalizeHandle(value);
    if (!handle) {
      setError("That is not a valid handle. Letters, numbers, underscores — up to 15.");
      inputRef.current?.focus();
      return;
    }
    setError(null);
    setSubmitting(true);
    rememberHandle(handle);
    router.push(`/u/${handle}`);
  }

  return (
    <form onSubmit={onSubmit} className="w-full" noValidate>
      <div
        className={`group flex w-full items-center rounded-2xl border bg-[#0A0A0A] transition-all duration-300 focus-within:border-accent/70 focus-within:ring-4 focus-within:ring-accent/10 ${
          error ? "border-[#F4212E]/70" : "border-line hover:border-[#3d4145]"
        } ${compact ? "p-1.5 pl-3.5" : "p-2 pl-4"}`}
      >
        <span
          aria-hidden="true"
          className={`select-none font-medium text-muted ${compact ? "text-base" : "text-lg"}`}
        >
          @
        </span>
        <label htmlFor={id} className="sr-only">
          X handle
        </label>
        <input
          ref={inputRef}
          id={id}
          name="handle"
          value={value}
          onChange={(event) => {
            setValue(event.target.value);
            if (error) setError(null);
          }}
          autoComplete="off"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="go"
          placeholder="any handle"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`flex-1 bg-transparent px-1.5 font-medium text-ink outline-none placeholder:font-normal placeholder:text-muted/70 ${
            compact ? "h-10 text-base" : "h-12 text-[17px]"
          }`}
        />
        <button
          type="submit"
          disabled={submitting}
          className={`group/button inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-accent font-bold text-white transition-all hover:bg-[#1a8cd8] active:scale-[0.98] disabled:cursor-wait disabled:opacity-70 ${
            compact ? "h-10 px-4 text-sm" : "h-12 px-5 text-[15px]"
          }`}
        >
          {submitting ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              <span className="hidden sm:inline">Reading</span>
            </>
          ) : (
            <>
              <span className="hidden sm:inline">Wrap my year</span>
              <span className="sm:hidden">Wrap it</span>
              <ArrowRight
                size={17}
                className="transition-transform group-hover/button:translate-x-0.5"
              />
            </>
          )}
        </button>
      </div>

      <div className="mt-2 flex min-h-[20px] items-start justify-between gap-3 px-1">
        <p
          id={`${id}-error`}
          role={error ? "alert" : undefined}
          className={`text-xs leading-relaxed text-[#F4212E] transition-opacity ${
            error ? "opacity-100" : "opacity-0"
          }`}
        >
          {error ?? "Placeholder"}
        </p>
        <p className="hidden shrink-0 text-xs text-muted/80 sm:block">
          Free · No login · 10 seconds
        </p>
      </div>
    </form>
  );
}
