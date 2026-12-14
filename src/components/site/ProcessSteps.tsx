"use client";

import { useRef, useState, type TouchEvent } from "react";
import LighthouseStage from "./LighthouseStage";

type Step = { title: string; time: string; text: string };

const SWIPE_DISTANCE = 40;

/*
 * The steps of a project. Wide screens show them all side by side. Smaller ones
 * show one at a time: swipe or use the arrows, and it loops around at the ends.
 */
export default function ProcessSteps({ steps }: { steps: Step[] }) {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState<"next" | "back">("next");
  const touch = useRef<{ x: number; y: number } | null>(null);

  const move = (to: "next" | "back") => {
    setDirection(to);
    setCurrent((c) => (c + (to === "next" ? 1 : -1) + steps.length) % steps.length);
  };

  const onTouchStart = (e: TouchEvent) => {
    /* Two fingers means zooming, not swiping. */
    touch.current = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
  };
  const onTouchEnd = (e: TouchEvent) => {
    if (!touch.current) return;
    const dx = e.changedTouches[0].clientX - touch.current.x;
    const dy = e.changedTouches[0].clientY - touch.current.y;
    touch.current = null;
    if (Math.abs(dx) > SWIPE_DISTANCE && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? "next" : "back");
  };

  if (steps.length === 0) return null;

  return (
    <div className="slider" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      <ol className={`steps from-${direction}`}>
        {steps.map((s, i) => (
          <li className={`step${i === current ? " is-current" : ""}`} key={s.title}>
            <LighthouseStage step={i} />
            <div>
              <h3>{s.title}</h3>
              <p className="step-time">{s.time}</p>
              <p className="muted">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>

      {steps.length > 1 && (
        <>
          <button type="button" className="slide-arrow slide-back" aria-label="Previous step" onClick={() => move("back")} />
          <button type="button" className="slide-arrow slide-next" aria-label="Next step" onClick={() => move("next")} />
          <div className="step-bars" aria-hidden="true">
            {steps.map((s, i) => (
              <span key={s.title} className={i === current ? "is-on" : undefined} />
            ))}
          </div>
          <p className="sr-only" aria-live="polite">
            {steps[current].title}
          </p>
        </>
      )}
    </div>
  );
}
