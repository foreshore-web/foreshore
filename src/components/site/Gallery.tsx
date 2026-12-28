"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent, type ReactNode, type RefObject } from "react";
import { img } from "@/lib/format";

/* The strip is one picture per item, so moving by an item's width always lands on the next one. */
const move = (strip: HTMLElement | null, by: 1 | -1) => strip?.scrollBy({ left: by * strip.children[0].clientWidth });

/* One row that scrolls sideways: swipe it, or use the arrows. The arrows hide when everything fits. */
function Strip({ strip, className, children }: { strip: RefObject<HTMLDivElement | null>; className: string; children: ReactNode }) {
  const [edge, setEdge] = useState({ start: true, end: true });

  useEffect(() => {
    const el = strip.current;
    if (!el) return;
    const update = () =>
      setEdge({ start: el.scrollLeft < 2, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 2 });
    const resized = new ResizeObserver(update);
    resized.observe(el);
    el.addEventListener("scroll", update, { passive: true });
    return () => {
      resized.disconnect();
      el.removeEventListener("scroll", update);
    };
  }, [strip]);

  return (
    <div className={className}>
      <div className="strip" ref={strip}>
        {children}
      </div>
      {!(edge.start && edge.end) && (
        <>
          <button type="button" className="slide-arrow slide-back" aria-label="Previous picture" aria-disabled={edge.start} onClick={() => move(strip.current, -1)} />
          <button type="button" className="slide-arrow slide-next" aria-label="Next picture" aria-disabled={edge.end} onClick={() => move(strip.current, 1)} />
        </>
      )}
    </div>
  );
}

/* Screenshots in one row. Each opens large in a pop-up over the page, where you can swipe through them all. */
export default function Gallery({ images, heading }: { images: string[]; heading?: string }) {
  const row = useRef<HTMLDivElement>(null);
  const large = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  if (images.length === 0) return null;

  const open = (i: number) => {
    dialog.current?.showModal();
    large.current?.scrollTo({ left: i * large.current.clientWidth, behavior: "instant" });
  };
  const onClick = (e: MouseEvent) => {
    if (!(e.target as Element).closest("img, .slide-arrow")) dialog.current?.close();
  };
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    move(large.current, e.key === "ArrowRight" ? 1 : -1);
  };

  return (
    <section className="page-section">
      {heading && <h3>{heading}</h3>}
      <Strip strip={row} className="gallery">
        {images.map((src, i) => (
          <button key={src} type="button" className="gallery-item" aria-label={`Open picture ${i + 1} of ${images.length}`} onClick={() => open(i)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img(src)} alt="" loading="lazy" />
          </button>
        ))}
      </Strip>

      <dialog ref={dialog} className="lightbox" aria-label={heading || "Pictures"} onClick={onClick} onKeyDown={onKeyDown}>
        <Strip strip={large} className="lightbox-strip">
          {images.map((src, i) => (
            <div key={src} className="lightbox-item">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img(src)} alt={`Picture ${i + 1} of ${images.length}`} loading="lazy" />
            </div>
          ))}
        </Strip>
        <button type="button" className="lightbox-close" aria-label="Close">
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
      </dialog>
    </section>
  );
}
