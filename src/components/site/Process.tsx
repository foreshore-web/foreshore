import ProcessSteps from "./ProcessSteps";
import { getProcess } from "@/lib/content";

export default function Process() {
  const process = getProcess();
  return (
    <section id="process" className="section process pad">
      <h2>{process.heading}</h2>
      <ProcessSteps steps={process.steps} />
      {process.note && <p className="note muted">{process.note}</p>}
    </section>
  );
}
