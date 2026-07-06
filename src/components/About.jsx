function About() {
  return (
    <section id="about" className="py-24">
      <div className="section grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-start">
        <div>
          <p className="text-sm uppercase tracking-[0.25em] text-purple-300">About</p>
          <h2 className="mt-4 text-4xl font-bold leading-tight md:text-5xl">Frontend developer building fast, polished digital products.</h2>
        </div>

        <div className="space-y-5 text-white/80 leading-8">
          <p>
            I am a BS Software Engineering student focused on modern frontend architecture, interface systems, and clean component-driven
            development.
          </p>
          <p>
            My workflow combines strong UI detail with performance best practices, ensuring websites feel premium while staying lightweight and
            maintainable.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;