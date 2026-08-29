/** Animated SVG gallows — each wrong guess draws one more stroke. */

interface HangmanProps {
  wrong: number;
  lost?: boolean;
}

const strokeCommon = {
  strokeLinecap: "round" as const,
  strokeWidth: 5,
  fill: "none",
};

export function Hangman({ wrong, lost = false }: HangmanProps) {
  const show = (n: number) => wrong >= n;
  const partClass = "origin-center transition-all duration-500";

  return (
    <svg
      viewBox="0 0 220 240"
      role="img"
      aria-label={`Hangman drawing, ${wrong} of 6 mistakes`}
      className={`h-full w-full ${lost ? "animate-shake" : ""}`}
    >
      <defs>
        <linearGradient id="hm-frame" gradientUnits="userSpaceOnUse" x1="20" y1="20" x2="190" y2="225">
          <stop offset="0%" stopColor="var(--primary)" />
          <stop offset="100%" stopColor="var(--primary-glow)" />
        </linearGradient>
        <filter id="hm-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3.2" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <g stroke="url(#hm-frame)" filter="url(#hm-glow)" {...strokeCommon}>
        <line x1="20" y1="225" x2="130" y2="225" />
        <line x1="55" y1="225" x2="55" y2="20" />
        <line x1="55" y1="20" x2="150" y2="20" />
        <line x1="150" y1="20" x2="150" y2="48" />
        <line x1="55" y1="55" x2="92" y2="20" />
      </g>

      <g
        stroke={lost ? "var(--destructive)" : "var(--foreground)"}
        filter="url(#hm-glow)"
        {...strokeCommon}
      >
        {show(1) && (
          <circle
            cx="150"
            cy="70"
            r="22"
            className={`${partClass} animate-pop`}
            style={{ transformBox: "fill-box" }}
          />
        )}
        {show(2) && <line x1="150" y1="92" x2="150" y2="155" className={`${partClass} animate-pop`} />}
        {show(3) && <line x1="150" y1="108" x2="118" y2="132" className={`${partClass} animate-pop`} />}
        {show(4) && <line x1="150" y1="108" x2="182" y2="132" className={`${partClass} animate-pop`} />}
        {show(5) && <line x1="150" y1="155" x2="122" y2="198" className={`${partClass} animate-pop`} />}
        {show(6) && <line x1="150" y1="155" x2="178" y2="198" className={`${partClass} animate-pop`} />}
      </g>

      {show(6) && (
        <g stroke="var(--destructive)" strokeWidth="3.5" strokeLinecap="round" className="animate-pop">
          <line x1="142" y1="64" x2="150" y2="72" />
          <line x1="150" y1="64" x2="142" y2="72" />
          <line x1="158" y1="64" x2="166" y2="72" />
          <line x1="166" y1="64" x2="158" y2="72" />
        </g>
      )}
    </svg>
  );
}
