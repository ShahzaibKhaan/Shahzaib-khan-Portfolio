const projects = [
  {
    title: "Digital Archive of Sindh Heritage",
    description: "A cultural heritage platform with searchable archives and a responsive browsing experience.",
    stack: "React, Tailwind CSS",
    link: "#",
  },
  {
    title: "Professional Portfolio Website",
    description: "A personal brand website designed to showcase work, services, and contact channels.",
    stack: "Vite, React",
    link: "#",
  },
  {
    title: "E-Commerce Frontend",
    description: "Modern storefront UI with reusable components and mobile-first product browsing flow.",
    stack: "React, API Integration",
    link: "#",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24">
      <div className="section">

        <h2 className="text-5xl font-bold mb-16">
          Selected Projects
        </h2>

        <div className="grid lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <article key={project.title} className="overflow-hidden rounded-3xl border border-purple-800/50 bg-[#1d012f]">
              <div className="h-48 bg-gradient-to-br from-purple-600/30 via-purple-500/10 to-transparent px-6 py-5">
                <p className="text-sm uppercase tracking-[0.2em] text-purple-300">{project.stack}</p>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold">{project.title}</h3>
                <p className="mt-3 text-white/75 leading-7">{project.description}</p>
                <a href={project.link} className="mt-5 inline-flex text-sm font-semibold text-purple-300 hover:text-purple-200">
                  View Case Study
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}