import { useState } from 'react';
import { site } from './config';
import { Section, Links } from './ui';

export default function Contact() {
  const [status, setStatus] = useState('');
  async function send(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = Object.fromEntries(new FormData(form));
    const body = `Name: ${d.name}\nEmail: ${d.email}\nProject: ${d.type}\n\n${d.message}`;
    if (site.formEndpoint) {
      setStatus('Sending…');
      try {
        const res = await fetch(site.formEndpoint, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) });
        if (!res.ok) throw new Error();
        form.reset();
        setStatus('Message sent. I’ll reply by email.');
      } catch { setStatus('Your message didn’t send. Please use WhatsApp or email instead.'); }
    } else if (site.email) {
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent('Project: ' + d.type)}&body=${encodeURIComponent(body)}`;
      setStatus('Your email app should open. Press send there.');
    } else if (site.whatsapp) {
      window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(body)}`, '_blank');
    } else setStatus('Contact details are not set up yet.');
  }
  return (
    <Section id="contact" title="Let’s talk about your project">
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <p className="mb-6 max-w-md text-fog">Tell me what you’re making, where it will be posted and when you need it.</p>
          <div className="flex flex-wrap gap-3"><Links className="btn-ghost" /></div>
        </div>
        <form onSubmit={send} className="space-y-4 rounded-lg bg-coal p-6">
          <input className="field" name="name" placeholder="Name" aria-label="Name" required />
          <input className="field" name="email" type="email" placeholder="Email" aria-label="Email" required />
          <select className="field" name="type" aria-label="Project type" required defaultValue="">
            <option value="" disabled>Project type</option>
            {['YouTube video', 'Reels', 'Shorts', 'Podcast', 'Social media video', 'Promotional video', 'Other'].map((o) => <option key={o}>{o}</option>)}
          </select>
          <textarea className="field" name="message" rows="4" placeholder="Message" aria-label="Message" required />
          <button className="btn-main w-full">Send message</button>
          <p role="status" className="text-sm text-fog">{status}</p>
        </form>
      </div>
    </Section>
  );
}
