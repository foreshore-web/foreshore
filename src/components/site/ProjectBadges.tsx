/* Line icons on a 24px grid, one per kind of project offered in the CMS. */
const ICONS: Record<string, string> = {
  Website: "M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20M2 12h20M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",
  "Web app": "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM2 9h20M6 6.5h.01M9 6.5h.01",
  Concept: "M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5M9 18h6M10 22h4",
  SaaS: "M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z",
  "Android app": "M3 18a9 9 0 0 1 18 0ZM6.5 6l2 3.7M17.5 6l-2 3.7M8.5 14.5h.01M15.5 14.5h.01",
  "iOS app": "M12 20.94c1.5 0 2.75 1.06 4 1.06 3 0 6-8 6-12.22A4.91 4.91 0 0 0 17 5c-2.22 0-4 1.44-5 2-1-.56-2.78-2-5-2a4.9 4.9 0 0 0-5 4.78C2 14 5 22 8 22c1.25 0 2.5-1.06 4-1.06ZM10 2c1 .5 2 2 2 5",
  "E-commerce": "M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4ZM3 6h18M16 10a4 4 0 0 1-8 0",
};
const PLUS = "M12 5v14M5 12h14";
const OTHER = "M12 8a4 4 0 1 0 0 8 4 4 0 1 0 0-8";

const Icon = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

/* Coloured by status. Inside a picture card it becomes a ribbon on the corner. */
export function StatusTag({ status }: { status: string }) {
  if (!status) return null;
  return (
    <span className="status-tag" data-status={status}>
      {status}
    </span>
  );
}

/*
 * One kind is a capsule with its name. Several are icon circles: the first three,
 * then a plus standing for the rest. `full` always spells out every name.
 */
export function TypeBadges({ types, full = false }: { types: string[]; full?: boolean }) {
  if (types.length === 0) return null;
  const named = full || types.length === 1;
  const shown = named ? types : types.slice(0, 3);
  const rest = types.slice(shown.length).join(", ");
  return (
    <ul className={`type-badges${named ? "" : " is-icons"}`}>
      {shown.map((t) => (
        <li key={t} title={named ? undefined : t}>
          <Icon d={ICONS[t] ?? OTHER} />
          <span className={named ? undefined : "sr-only"}>{t}</span>
        </li>
      ))}
      {rest && (
        <li title={rest}>
          <Icon d={PLUS} />
          <span className="sr-only">{rest}</span>
        </li>
      )}
    </ul>
  );
}
