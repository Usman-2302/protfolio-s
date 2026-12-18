// LAB ONLY. A real piece of Samra's work as a link to its case page. Hover, focus or tap: the picture splits on the
// brand's cut (29.36° from vertical, through its centre) and the halves slip 6px along it, as the mark's halves do
// (MOTION.md: card media splits 6px along the cut).
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import type { Quote } from "./shared";
import s from "./work-frame.module.css";

const TAN = Math.tan((29.36 * Math.PI) / 180);

export function WorkFrame({ work, sizes, className }: { work: NonNullable<Quote["work"]>; sizes: string; className?: string }) {
  const [w, h] = work.ratio.split(" / ").map(Number);
  // half the cut's horizontal run, as a share of the frame's width
  const o = `${(((TAN * h) / w / 2) * 100).toFixed(2)}%`;
  return (
    <Link href={work.href} className={`${s.frame} ${className ?? ""}`} style={{ aspectRatio: work.ratio, "--o": o } as CSSProperties} aria-label={`${work.title}, open the case`}>
      <span className={`${s.half} ${s.a}`} aria-hidden>
        <Image src={work.poster} alt="" fill sizes={sizes} className={s.img} />
      </span>
      <span className={`${s.half} ${s.b}`} aria-hidden>
        <Image src={work.poster} alt="" fill sizes={sizes} className={s.img} />
      </span>
    </Link>
  );
}
