// icon = an SVG path (24 × 24, drawn as a line). Icons only show in the phone's
// floating tab bar on the home page — see "Floating tab bar" in bookshelf.css.
export const FILTERS = [
  { id: "all", label: "All", icon: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z" },
  { id: "projects", label: "Projects", icon: "M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" },
  { id: "experience", label: "Experience", icon: "M3 8h18v11H3zM8 8V5h8v3M3 13h18" },
  { id: "education", label: "Education", icon: "M2 9l10-5 10 5-10 5zM6 11v5c3 2 9 2 12 0v-5M22 9v6" },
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
          <svg className="filter-bar__icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d={f.icon} />
          </svg>
          <span>{f.label}</span>
        </button>
      ))}
    </div>
  );
}
