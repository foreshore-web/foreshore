"use client";

import { useState } from "react";
import { img } from "@/lib/format";

/* Two pictures on top of each other. Dragging the handle shows more of one or the other. */
export default function BeforeAfter({ before, after }: { before: string; after: string }) {
  const [at, setAt] = useState(50);
  return (
    <div className="compare" style={{ "--at": `${at}%` } as React.CSSProperties}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={img(after)} alt="After" loading="lazy" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="compare-before" src={img(before)} alt="Before" loading="lazy" />
      <span className="compare-label" aria-hidden="true">Before</span>
      <span className="compare-label is-after" aria-hidden="true">After</span>
      <input type="range" min="0" max="100" value={at} aria-label="Before and after" aria-valuetext={`${at}% before`} onChange={(e) => setAt(Number(e.target.value))} />
    </div>
  );
}
