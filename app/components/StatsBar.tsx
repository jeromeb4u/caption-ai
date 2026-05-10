export default function StatsBar() {
  const stats = [
    { value: "2M+", label: "Captions Generated" },
    { value: "50K+", label: "Creators" },
    { value: "30+", label: "Languages" },
    { value: "4.9/5", label: "Average Rating" },
  ];

  return (
    <section className="py-12 px-6 border-y border-border">
      <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {stats.map(({ value, label }) => (
          <div key={label}>
            <p className="text-3xl md:text-4xl font-extrabold text-primary mb-1">
              {value}
            </p>
            <p className="text-muted text-sm">{label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
