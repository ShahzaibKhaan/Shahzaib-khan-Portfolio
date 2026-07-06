export default function Services() {
  const services = [
    {
      title: "Frontend Development",
      description: "Responsive and accessible interfaces built with React and modern CSS tooling.",
    },
    {
      title: "UI Engineering",
      description: "Reusable component systems that keep products consistent as they scale.",
    },
    {
      title: "Performance Optimization",
      description: "Rendering, bundle, and loading improvements for a smooth user experience.",
    },
  ];

  return (
    <section id="services" className="py-24">
      <div className="section">
        <h2 className="mb-12 text-5xl font-bold">What I Do</h2>
        <div className="grid lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <article key={service.title} className="rounded-3xl border border-purple-800/60 bg-[#1d012f] p-8">
              <h3 className="text-xl font-semibold">{service.title}</h3>
              <p className="mt-3 text-white/70 leading-7">{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}