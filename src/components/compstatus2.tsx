const OPERATIONS_STATS = [
  { value: "567M", label: "Miles Driven" },
  { value: "8k", label: "Loads Delivered" },
  { value: "10", label: "Terminals" },
  { value: "15", label: "On-site Locations" },
];

export default function Compstatus2() {
  return (
    <section className="comp-section2" aria-label="Operations metrics">
      <div className="container stats-strip">
        {OPERATIONS_STATS.map((stat) => (
          <div key={stat.label}>
            <span className="stats-strip__value">{stat.value}</span>
            <span className="stats-strip__label">{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}