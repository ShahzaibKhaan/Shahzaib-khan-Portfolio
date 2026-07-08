import { useState } from 'react';

const initialFormState = {
  firstName: '',
  lastName: '',
  email: '',
  workType: 'portfolio website',
  details: '',
  captcha: '',
};

export default function Contact() {
  const [formData, setFormData] = useState(initialFormState);
  const [status, setStatus] = useState('');
  const captchaQuestion = '3 + 4';
  const captchaAnswer = '7';
  const formSubmitAction = 'https://formsubmit.co/ajax/shahzebkhaan097@gmail.com';

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (formData.captcha.trim() !== captchaAnswer) {
      setStatus('Captcha is not correct. Please try again.');
      return;
    }

    setStatus('Sending your message...');

    try {
      const response = await fetch(formSubmitAction, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          _subject: 'New portfolio contact form submission',
          _template: 'table',
          _replyto: formData.email.trim(),
          _captcha: 'false',
          firstName: formData.firstName.trim(),
          lastName: formData.lastName.trim(),
          email: formData.email.trim(),
          workType: formData.workType,
          details: formData.details.trim(),
          captcha: formData.captcha.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error('Unable to send message at this time.');
      }

      setStatus('Your message was sent to my email successfully.');
      setFormData(initialFormState);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Unable to send message at this time.');
    }
  }

  return (
    <section id="contact" className="px-6 py-24 md:px-12">
      <div className="section mx-auto max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.3em] text-white/55">
            Start a project
          </span>
          <h2 className="mt-5 text-4xl font-semibold tracking-tight text-white md:text-6xl">
            Let&apos;s build something polished.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-white/65 md:text-base">
            Send the details of what you need. I&apos;ll review it and reply with a clear next step, timeline, and the best way to handle the work.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <aside className="rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.28)] backdrop-blur md:p-8">
            <p className="text-xs uppercase tracking-[0.35em] text-white/45">Project intake</p>
            <h3 className="mt-4 text-2xl font-semibold text-white">Professional, clean, and easy to review.</h3>
            <p className="mt-4 max-w-md text-sm leading-7 text-white/65">
              The form is organized like a real client brief so it feels clear, intentional, and easy to fill out.
            </p>

            <div className="mt-8 grid gap-3">
              <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                <p className="text-xs uppercase tracking-[0.25em] text-white/45">Focus</p>
                <p className="mt-2 text-sm text-white/80">Portfolio websites, UI refinement, frontend work.</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                <p className="text-xs uppercase tracking-[0.25em] text-white/45">Response style</p>
                <p className="mt-2 text-sm text-white/80">Short, clear, and action-oriented replies.</p>
              </div>
            </div>
          </aside>

          <form
            onSubmit={handleSubmit}
            className="grid gap-5 rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.04))] p-6 shadow-[0_28px_90px_rgba(0,0,0,0.35)] backdrop-blur md:p-8"
          >
            <div className="grid gap-5 md:grid-cols-2">
              <label className="grid gap-2 text-left">
                <span className="text-xs uppercase tracking-[0.25em] text-white/55">First name</span>
                <input
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  type="text"
                  placeholder="Your first name"
                  required
                  className="rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-white outline-none transition placeholder:text-white/30 focus:border-purple-400 focus:bg-black/35"
                />
              </label>

              <label className="grid gap-2 text-left">
                <span className="text-xs uppercase tracking-[0.25em] text-white/55">Last name</span>
                <input
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  type="text"
                  placeholder="Your last name"
                  required
                  className="rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-white outline-none transition placeholder:text-white/30 focus:border-purple-400 focus:bg-black/35"
                />
              </label>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <label className="grid gap-2 text-left">
                <span className="text-xs uppercase tracking-[0.25em] text-white/55">Email</span>
                <input
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  type="email"
                  placeholder="you@example.com"
                  required
                  className="rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-white outline-none transition placeholder:text-white/30 focus:border-purple-400 focus:bg-black/35"
                />
              </label>

              <label className="grid gap-2 text-left">
                <span className="text-xs uppercase tracking-[0.25em] text-white/55">Kind of work</span>
                <select
                  name="workType"
                  value={formData.workType}
                  onChange={handleChange}
                  required
                  className="rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-white outline-none transition focus:border-purple-400 focus:bg-black/35"
                >
                  <option value="portfolio website">Portfolio website</option>
                  <option value="business website">Business website</option>
                  <option value="landing page">Landing page</option>
                  <option value="ui redesign">UI redesign</option>
                  <option value="frontend bug fix">Frontend bug fix</option>
                  <option value="other">Other</option>
                </select>
              </label>
            </div>

            <label className="grid gap-2 text-left">
              <span className="text-xs uppercase tracking-[0.25em] text-white/55">Project details</span>
              <textarea
                name="details"
                value={formData.details}
                onChange={handleChange}
                rows="7"
                placeholder="Tell me what you need, the goal, and any references or deadlines."
                required
                className="rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-white outline-none transition placeholder:text-white/30 focus:border-purple-400 focus:bg-black/35"
              />
            </label>

            <div className="grid gap-4 md:grid-cols-[1fr_180px] md:items-end">
              <label className="grid gap-2 text-left">
                <span className="text-xs uppercase tracking-[0.25em] text-white/55">Captcha: {captchaQuestion}</span>
                <input
                  name="captcha"
                  value={formData.captcha}
                  onChange={handleChange}
                  type="text"
                  placeholder="Answer"
                  required
                  className="rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-white outline-none transition placeholder:text-white/30 focus:border-purple-400 focus:bg-black/35"
                />
              </label>

              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-500 px-8 py-3 font-semibold text-white shadow-lg shadow-violet-950/30 transition hover:translate-y-[-1px] hover:from-violet-500 hover:to-fuchsia-400"
              >
                Submit request
              </button>
            </div>

            {status ? (
              <p className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white/70">
                {status}
              </p>
            ) : null}
          </form>
        </div>
      </div>
    </section>
  );
}