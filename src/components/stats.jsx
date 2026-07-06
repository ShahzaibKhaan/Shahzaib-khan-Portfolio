export default function Stats() {
  const stats = [
    ["12+", "Completed Projects"],
    ["8+", "Happy Clients"],
    ["10+", "Core Technologies"],
    ["100%", "Commitment"],
  ];

  return (
    <section className="gradient py-12">
      <div className="section grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
        {stats.map((s) => (
          <div key={s[0]}>
            <h2 className="text-4xl font-bold">{s[0]}</h2>
            <p className="mt-2 text-purple-100">{s[1]}</p>
          </div>
        ))}
      </div>
    </section>
  );
}