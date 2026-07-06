function Education() {
  const education = [
    {
      title: "BS Software Engineering",
      detail: "complete university, waiting for result",
    },
    {
      title: "Intermediate",
      detail: "S.M. Government Science College, Karachi",
    },
    {
      title: "Matriculation",
      detail: "Nasra Secondary School, Saddar Karachi",
    },
  ];

  return (
    <section id="education" className="py-24">
      <div className="section">
        <h2 className="text-5xl font-bold mb-12">Education</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {education.map((item) => (
            <article key={item.title} className="rounded-2xl border border-purple-800/50 bg-[#170224] p-6">
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 text-white/75 leading-7">{item.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;