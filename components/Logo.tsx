import Link from "next/link";

export function LogoMark({ size = 34, className = "" }: { size?: number; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center rounded-[28%] bg-accent font-black text-white shadow-[0_8px_30px_-10px_rgba(29,155,240,0.8)] ${className}`}
      style={{ width: size, height: size, fontSize: size * 0.54, letterSpacing: "-0.05em" }}
    >
      W
    </span>
  );
}

export function Logo({ href = "/" }: { href?: string }) {
  return (
    <Link href={href} className="group flex items-center gap-2.5" aria-label="X Wrapped home">
      <LogoMark />
      <span className="text-[17px] font-extrabold tracking-tight text-ink">
        xwrapped
        <span className="text-accent">.</span>
      </span>
    </Link>
  );
}
