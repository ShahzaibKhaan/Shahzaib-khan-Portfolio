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
    <section id="contact" className="py-24">
      <div className="section mx-auto max-w-4xl">
        <div className="text-center">
          <h2 className="text-5xl font-bold md:text-6xl">Let&apos;s Build Something Great</h2>
          <p className="mx-auto mt-6 max-w-2xl leading-8 text-white/70">
            Share what kind of work you need and how I can help. This form is only for collecting details on the page, and it does not send an email.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-12 grid gap-6 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl shadow-black/20 backdrop-blur md:p-8">
          <div className="grid gap-6 md:grid-cols-2">
            <label className="grid gap-2 text-left">
              <span className="text-sm font-medium text-white/80">First name</span>
              <input
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                type="text"
                placeholder="Your first name"
                required
                className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none transition placeholder:text-white/30 focus:border-purple-500"
              />
            </label>

            <label className="grid gap-2 text-left">
              <span className="text-sm font-medium text-white/80">Last name</span>
              <input
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                type="text"
                placeholder="Your last name"
                required
                className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none transition placeholder:text-white/30 focus:border-purple-500"
              />
            </label>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <label className="grid gap-2 text-left">
              <span className="text-sm font-medium text-white/80">Email</span>
              <input
                name="email"
                value={formData.email}
                onChange={handleChange}
                type="email"
                placeholder="you@example.com"
                required
                className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none transition placeholder:text-white/30 focus:border-purple-500"
              />
            </label>

            <label className="grid gap-2 text-left">
              <span className="text-sm font-medium text-white/80">Kind of work</span>
              <select
                name="workType"
                value={formData.workType}
                onChange={handleChange}
                required
                className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none transition focus:border-purple-500"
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
            <span className="text-sm font-medium text-white/80">Detailed work / message</span>
            <textarea
              name="details"
              value={formData.details}
              onChange={handleChange}
              rows="6"
              placeholder="Tell me what you need help with, your goals, and any details that matter."
                required
              className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none transition placeholder:text-white/30 focus:border-purple-500"
            />
          </label>

          <div className="grid gap-6 md:grid-cols-[1fr_180px] md:items-end">
            <label className="grid gap-2 text-left">
              <span className="text-sm font-medium text-white/80">Captcha: {captchaQuestion}</span>
              <input
                name="captcha"
                value={formData.captcha}
                onChange={handleChange}
                type="text"
                placeholder="Answer"
                required
                className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-white outline-none transition placeholder:text-white/30 focus:border-purple-500"
              />
            </label>

            <button
              type="submit"
              className="inline-flex justify-center rounded-full bg-purple-600 px-8 py-3 font-semibold text-white transition hover:bg-purple-500"
            >
              Submit
            </button>
          </div>

          {status ? <p className="text-sm text-white/70">{status}</p> : null}
        </form>
      </div>
    </section>
  );
}