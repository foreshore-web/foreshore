import Link from "next/link";
import ContactButton from "./ContactButton";
import { getFunding, paragraphs } from "@/lib/content";

/* Innovation PEI funding note, on the home page and the pricing page. Hidden when the heading is blank. */
export default function Funding() {
  const f = getFunding();
  if (!f.heading) return null;
  return (
    <aside className="funding" aria-labelledby="funding-heading">
      <div>
        <h2 id="funding-heading">{f.heading}</h2>
        {paragraphs(f.text).map((p) => (
          <p className="muted" key={p}>
            {p}
          </p>
        ))}
        {f.disclaimer && <p className="funding-disclaimer">{f.disclaimer}</p>}
      </div>
      <div className="funding-actions">
        {f.buttonText && <ContactButton className="btn btn-accent">{f.buttonText}</ContactButton>}
        {f.link && f.linkText && f.link.startsWith("/") && (
          <Link className="more" href={f.link}>
            {f.linkText}
          </Link>
        )}
        {f.link && f.linkText && !f.link.startsWith("/") && (
          <a className="more" href={f.link} target="_blank" rel="noopener">
            {f.linkText}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        )}
      </div>
    </aside>
  );
}
