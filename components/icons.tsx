import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function base({ size = 20, ...props }: IconProps) {
  return {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    ...props,
  };
}

export function ArrowRight(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function ArrowDown(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 5v14M6 13l6 6 6-6" />
    </svg>
  );
}

export function Download(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 3v12m0 0 4-4m-4 4-4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
    </svg>
  );
}

export function LinkIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M10 13a5 5 0 0 0 7.1 0l2-2a5 5 0 0 0-7.1-7.1L10.9 5" />
      <path d="M14 11a5 5 0 0 0-7.1 0l-2 2A5 5 0 0 0 12 20.1l1.1-1.1" />
    </svg>
  );
}

export function Share(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 16V4m0 0L7 9m5-5 5 5" />
      <path d="M5 14v5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5" />
    </svg>
  );
}

export function Sparkle(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 3l1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3z" />
      <path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z" />
    </svg>
  );
}

export function Lock(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="4" y="10" width="16" height="11" rx="2.5" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
    </svg>
  );
}

export function EyeOff(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M3 3l18 18" />
      <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
      <path d="M9.9 5.2A10.8 10.8 0 0 1 12 5c5.5 0 9 5.2 9 7 0 .7-.4 1.7-1.2 2.8M6.2 6.3C3.8 8 2.6 10.2 2.6 12c0 1.8 3.5 7 9.4 7 1.2 0 2.3-.2 3.3-.6" />
    </svg>
  );
}

export function Check(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4 12.5l5 5L20 6.5" />
    </svg>
  );
}

export function Info(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v6M12 7.5v.01" />
    </svg>
  );
}

export function Heart({ size = 20, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M12 21s-8.5-5.3-8.5-11A4.5 4.5 0 0 1 12 6.4 4.5 4.5 0 0 1 20.5 10c0 5.7-8.5 11-8.5 11z" />
    </svg>
  );
}

export function Reply({ size = 20, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M4.5 3h15A2.5 2.5 0 0 1 22 5.5v9a2.5 2.5 0 0 1-2.5 2.5H13l-4.7 4.2c-.6.5-1.3.1-1.3-.6V17H4.5A2.5 2.5 0 0 1 2 14.5v-9A2.5 2.5 0 0 1 4.5 3z" />
    </svg>
  );
}

export function Repost({ size = 20, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M7 4 2.5 8.5l1.4 1.4L6 7.8V16a3 3 0 0 0 3 3h4v-2H9a1 1 0 0 1-1-1V7.8l2.1 2.1 1.4-1.4L7 4zm10 16 4.5-4.5-1.4-1.4-2.1 2.1V8a3 3 0 0 0-3-3h-4v2h4a1 1 0 0 1 1 1v8.2l-2.1-2.1-1.4 1.4L17 20z" />
    </svg>
  );
}

export function Quote({ size = 20, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M9.5 5C6 5 3 8 3 11.5S5.8 18 9.2 18c.4 0 .8 0 1.2-.1-.8 1.6-2.1 2.8-3.9 3.6l.8 1.9c4.4-1.6 7.2-5.4 7.2-10.4C14.5 8 12.4 5 9.5 5zm10 0C16 5 13 8 13 11.5S15.8 18 19.2 18c.4 0 .8 0 1.2-.1-.8 1.6-2.1 2.8-3.9 3.6l.8 1.9c4.4-1.6 7.2-5.4 7.2-10.4C24.5 8 22.4 5 19.5 5z" />
    </svg>
  );
}

export function Verified({ size = 20, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className={className}
      aria-label="Verified account"
      role="img"
    >
      <circle cx="12" cy="12" r="10" fill="#1D9BF0" />
      <path d="M10.3 16.6 6 12.3l1.5-1.5 2.8 2.8 6.2-6.2 1.5 1.5z" fill="#fff" />
    </svg>
  );
}

export function Menu(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}
