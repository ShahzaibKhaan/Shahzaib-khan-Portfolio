export default function Skills() {
  const skills = [
    { name: "React", level: "Advanced" },
    { name: "JavaScript", level: "Advanced" },
    { name: "Tailwind CSS", level: "Advanced" },
    { name: "Next.js", level: "Intermediate" },
    { name: "Node.js", level: "Intermediate" },
    { name: "MongoDB", level: "Intermediate" },
    { name: "Git / GitHub", level: "Advanced" },
    { name: "HTML / CSS", level: "Expert" },
  ];

  return (
    <section id="skills" className="py-24">
      <div className="section">
        <h2 className="text-5xl font-bold mb-12">Skills</h2>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((skill) => (
            <div key={skill.name} className="rounded-2xl border border-purple-800/50 bg-[#190228] p-5">
              <p className="font-semibold">{skill.name}</p>
              <p className="mt-2 text-sm text-purple-300">{skill.level}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}