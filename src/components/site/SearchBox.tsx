import { useId } from "react";

type Props = { label: string; value: string; onChange: (value: string) => void; suggestions?: string[] };

/* A search field, with optional suggestions. The browser shows only the ones matching what's typed. */
export default function SearchBox({ label, value, onChange, suggestions }: Props) {
  const listId = useId();
  return (
    <label className="search-box">
      <span className="sr-only">{label}</span>
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
      <input
        type="search"
        list={suggestions && listId}
        autoComplete="off"
        placeholder={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {suggestions && (
        <datalist id={listId}>
          {[...new Set(suggestions.filter(Boolean))].map((s) => (
            <option key={s} value={s} />
          ))}
        </datalist>
      )}
    </label>
  );
}
