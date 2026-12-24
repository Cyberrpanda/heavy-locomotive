const WORKFORCE_STATS = [
  { value: "11k", label: "Drivers" },
  { value: "3k", label: "Support Staff" },
  { value: "1k", label: "Technicians" },
  { value: "2k", label: "Owner Operators" },
];

export default function Compstatus() {
  return (
    <section className="comp-section" aria-label="Workforce metrics">
      <div className="container stats-strip">
        {WORKFORCE_STATS.map((stat) => (
          <div key={stat.label}>
            <span className="stats-strip__value">{stat.value}</span>
            <span className="stats-strip__label">{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}