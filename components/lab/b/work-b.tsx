"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { selectedWork, type Pick } from "@/content/home";
import { services } from "@/content/services";
import s from "./work-b.module.css";

// Direction B · Selected work: the edit bay. A dark chapter (the hero's reel grew into it).
// Desktop: one player, the pieces as an editorial list; pointing at a piece cuts it in on the diagonal.
// Phone: the list becomes a swipe row of posters; tap plays with sound.
const serviceName = (slug: string) => services.find((x) => x.slug === slug)?.name ?? "";
const still = (m: Pick["media"]) => (m.kind === "carousel" ? m.slides[0] : m.kind === "image" ? m.src : m.poster);

function Frame({ item, live }: { item: Pick; live: boolean }) {
  const v = useRef<HTMLVideoElement>(null);
  const m = item.media;
  useEffect(() => {
    const el = v.current;
    if (!el) return;
    if (live && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) el.play().catch(() => {});
    else el.pause();
  }, [live]);
  return m.kind === "video" ? (
    <video ref={v} className={s.cover} src={m.src} poster={m.poster} muted loop playsInline preload="metadata" />
  ) : (
    // eslint-disable-next-line @next/next/no-img-element
    <img className={s.contain} src={still(m)} alt="" />
  );
}

export function WorkB() {
  const [active, setActive] = useState(0);
  const [layers, setLayers] = useState<{ i: number; k: number }[]>([{ i: 0, k: 0 }]);
  const [inView, setInView] = useState(false);
  const bay = useRef<HTMLElement>(null);
  const k = useRef(0);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.3 });
    io.observe(bay.current!);
    return () => io.disconnect();
  }, []);

  const show = (i: number) => {
    if (i === active) return;
    setActive(i);
    k.current += 1;
    // keep the outgoing frame under the incoming one until the cut lands
    setLayers((l) => [...l.slice(-1), { i, k: k.current }]);
  };

  const item = selectedWork[active];

  return (
    <section ref={bay} className={s.bay} aria-labelledby="work-title-b">
      <div className={s.inner}>
        <div className={s.head}>
          <h2 id="work-title-b" className="font-display text-h2 font-semibold">Selected work</h2>
          <Link href="/work" className={s.all}>See all work</Link>
        </div>

        <div className={s.desk}>
          <figure className={s.player}>
            {layers.map((l, n) => (
              <div key={l.k} className={`${s.layer} ${n > 0 ? s.cutIn : ""}`}>
                <Frame item={selectedWork[l.i]} live={inView && l.i === active} />
              </div>
            ))}
            <figcaption className={s.cap}>
              <span>{item.project.title}</span>
              <span>{item.media.format}</span>
            </figcaption>
          </figure>

          <ol className={s.list}>
            {selectedWork.map((w, i) => (
              <li key={i}>
                <Link
                  href={`/work/${w.project.slug}`}
                  className={`${s.row} ${i === active ? s.on : ""}`}
                  onPointerEnter={() => show(i)}
                  onFocus={() => show(i)}
                  aria-current={i === active ? "true" : undefined}
                >
                  <span className={s.num}>{String(i + 1).padStart(2, "0")}</span>
                  <span className={s.name}>{w.media.title}</span>
                  <span className={s.kind}>{serviceName(w.project.services[0])}</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>

        <PhoneRow />
      </div>
    </section>
  );
}

function PhoneRow() {
  const [playing, setPlaying] = useState<number | null>(null);
  const refs = useRef<(HTMLVideoElement | null)[]>([]);
  const toggle = (i: number) => {
    refs.current.forEach((v, n) => { if (v && n !== i) { v.pause(); v.currentTime = 0; } });
    const v = refs.current[i];
    if (!v) return;
    if (playing === i) { v.pause(); setPlaying(null); }
    else { v.muted = false; v.play().then(() => setPlaying(i)).catch(() => {}); }
  };
  return (
    <ul className={s.phone}>
      {selectedWork.map((w, i) => {
        const m = w.media;
        return (
          <li key={i} className={s.card}>
            <div className={s.cardMedia} style={{ aspectRatio: m.format.replace(":", " / ") }}>
              {m.kind === "video" ? (
                <>
                  <video ref={(el) => { refs.current[i] = el; }} className={s.cover} src={m.src} poster={m.poster} loop playsInline preload="none" />
                  <button type="button" className={s.tap} onClick={() => toggle(i)} aria-pressed={playing === i} aria-label={`${playing === i ? "Pause" : "Play"} ${m.title} with sound`}>
                    <span className={`${s.tapIcon} ${playing === i ? s.tapOn : ""}`} aria-hidden />
                  </button>
                </>
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img className={s.cover} src={still(m)} alt="" loading="lazy" />
              )}
            </div>
            <Link href={`/work/${w.project.slug}`} className={s.cardName}>{m.title}</Link>
            <span className={s.kind}>{serviceName(w.project.services[0])}</span>
          </li>
        );
      })}
    </ul>
  );
}
