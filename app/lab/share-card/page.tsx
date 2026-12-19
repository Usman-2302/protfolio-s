import type { Metadata } from "next";
import s from "./share-card.module.css";

export const metadata: Metadata = { title: "Share card (lab)", robots: { index: false } };

// LAB ONLY: the share card's source. Shot at 1200 × 630 into public/og.png (research/lab/bin/share-card.cjs);
// re-shoot after changing it. Paper ground, the mark, her name, what she sells, and three of her real reels.
const reels = ["/media/re-dream-home.jpg", "/media/tfq-make-time.jpg", "/media/re-3-mistakes.jpg"];

export default function ShareCard() {
  return (
    <div className={s.card} id="card">
      <div className={s.text}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/mark.svg" alt="" className={s.mark} />
        <p className={s.name}>Samra Arshad</p>
        <p className={s.line}>Meta ads, reels and content that bring businesses real inquiries.</p>
        <p className={s.meta}>Freelance digital marketer, worldwide</p>
      </div>
      <div className={s.reels}>
        {reels.map((r) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={r} src={r} alt="" className={s.reel} />
        ))}
      </div>
    </div>
  );
}
