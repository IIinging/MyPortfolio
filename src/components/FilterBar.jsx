export const FILTERS = [
  { id: "all", label: "All" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
];

// Shared by the bookshelf and the list page.
export default function FilterBar({ value, onChange, className = "" }) {
  return (
    <div className={`filter-bar ${className}`} role="group" aria-label="Filter by category">
      <span className="filter-bar__label">Show</span>
      {FILTERS.map((f) => (
        <button
          key={f.id}
          type="button"
          className="filter-bar__btn"
          aria-pressed={value === f.id}
          onClick={() => onChange(f.id)}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}
