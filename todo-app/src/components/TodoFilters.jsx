export default function TodoFilters({ filters, activeFilter, onChange }) {
  return (
    <nav className="filters" aria-label="Filter kegiatan">
      {filters.map((filter) => (
        <button
          aria-pressed={activeFilter === filter.id}
          className={`filter-button${activeFilter === filter.id ? " is-active" : ""}`}
          key={filter.id}
          onClick={() => onChange(filter.id)}
          type="button"
        >
          {filter.label}
        </button>
      ))}
    </nav>
  );
}
