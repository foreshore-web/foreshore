import { getFaq } from "@/lib/content";

export default function Faq() {
  const faq = getFaq();
  return (
    <section id="faq" className="section faq pad">
      <h2>{faq.heading}</h2>
      <div className="faq-list">
        {faq.items.map((f) => (
          <details className="faq-item" key={f.question}>
            <summary>
              <h3>{f.question}</h3>
            </summary>
            <p className="muted">{f.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
