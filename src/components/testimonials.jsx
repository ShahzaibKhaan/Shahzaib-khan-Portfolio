export default function Testimonials() {
  const testimonials = [
    {
      quote: "Shahzaib delivered clean frontend code and communicated progress clearly across the project timeline.",
      author: "Client Feedback",
    },
    {
      quote: "The final UI was smooth, responsive, and much more polished than our initial expectations.",
      author: "Startup Team",
    },
  ];

  return (
    <section id="testimonials" className="py-24">
      <div className="section">
        <h2 className="text-5xl font-bold mb-10">Testimonials</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {testimonials.map((item) => (
            <figure key={item.quote} className="rounded-3xl border border-purple-800/50 bg-[#1d012f] p-8">
              <blockquote className="leading-8 text-white/85">"{item.quote}"</blockquote>
              <figcaption className="mt-4 text-sm uppercase tracking-[0.2em] text-purple-300">{item.author}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}