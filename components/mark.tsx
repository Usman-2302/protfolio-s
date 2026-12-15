import { useId } from "react";

// The S-frame mark (DESIGN.md, brand/). Geometry is fixed: never edit by eye.
const UPPER = "0,0 90,0 90,40 41.25,40 30,60 54.05,60 31.55,100 0,100";
const LOWER = "90,160 0,160 0,120 48.75,120 60,100 35.95,100 58.45,60 90,60";

type Props = {
  /** "full": halves slipped (default). "small": halves locked, for under 24px. */
  variant?: "full" | "small";
  className?: string;
  title?: string;
};

/** Upper half uses currentColor; lower half uses --mark-accent (default cut red). */
export function Mark({ variant = "full", className, title }: Props) {
  const id = useId().replace(/:/g, "");
  const clip = `sa-frame-${id}`;
  const slipped = variant === "full";
  return (
    <svg
      viewBox={slipped ? "-8 -8 106 176" : "-6 -6 102 172"}
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <defs>
        <clipPath id={clip}>
          <rect width="90" height="160" rx="12" />
        </clipPath>
      </defs>
      <g data-half="upper" transform={slipped ? "translate(-1.08 1.92)" : undefined}>
        <polygon points={UPPER} fill="currentColor" clipPath={`url(#${clip})`} />
      </g>
      <g data-half="lower" transform={slipped ? "translate(1.08 -1.92)" : undefined}>
        <polygon points={LOWER} fill="var(--mark-accent, var(--color-cut))" clipPath={`url(#${clip})`} />
      </g>
    </svg>
  );
}
