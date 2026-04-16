type Props = {
  variant?: "wordmark" | "mark";
  className?: string;
};

export default function Logo({ variant = "wordmark", className = "" }: Props) {
  if (variant === "mark") {
    return (
      <svg
        viewBox="0 0 32 32"
        className={className}
        aria-label="Level Up Agency"
      >
        <defs>
          <linearGradient id="mark-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#64B5FF" />
            <stop offset="100%" stopColor="#0A84FF" />
          </linearGradient>
        </defs>
        <path
          d="M16 4 L28 26 L4 26 Z"
          fill="url(#mark-grad)"
          stroke="rgba(255,255,255,0.8)"
          strokeWidth="0.6"
        />
        <path
          d="M16 4 L28 26 L4 26 Z"
          fill="none"
          stroke="rgba(10,26,58,0.15)"
          strokeWidth="0.6"
        />
      </svg>
    );
  }

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <svg
        viewBox="0 0 32 32"
        className="h-5 w-5"
        aria-hidden
      >
        <defs>
          <linearGradient id="wm-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#64B5FF" />
            <stop offset="100%" stopColor="#0A84FF" />
          </linearGradient>
        </defs>
        <path d="M16 4 L28 26 L4 26 Z" fill="url(#wm-grad)" />
      </svg>
      <span className="flex items-baseline gap-[0.2em] text-[17px] leading-none">
        <span className="italic-display text-ink">Level Up</span>
        <span className="font-medium tracking-tight text-ink/80">Agency</span>
      </span>
    </div>
  );
}
