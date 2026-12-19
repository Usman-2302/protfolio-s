// LAB ONLY. A real piece of Samra's work as a link to its case page. Hover, focus or tap: the frame lifts 4px onto
// the raise shadow (owner, 2026-12-19: no diagonal split over media).
import Image from "next/image";
import Link from "next/link";
import type { Quote } from "./shared";
import s from "./work-frame.module.css";

export function WorkFrame({ work, sizes, className }: { work: NonNullable<Quote["work"]>; sizes: string; className?: string }) {
  return (
    <Link href={work.href} className={`${s.frame} ${className ?? ""}`} style={{ aspectRatio: work.ratio }} aria-label={`${work.title}, open the case`}>
      <Image src={work.poster} alt="" fill sizes={sizes} className={s.img} />
    </Link>
  );
}
