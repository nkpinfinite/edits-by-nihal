import { site } from './config';
import { Section, Links } from './ui';
import Portfolio from './Portfolio';
import Contact from './Contact';

const nav = [['Work', 'work'], ['About', 'about'], ['Services', 'services'], ['Contact', 'contact']];
const skills = ['Video editing', 'Storytelling & pacing', 'Color grading', 'Sound design', 'Motion graphics', 'Social media editing', 'YouTube content editing', 'Short-form content'];
const services = [
  ['YouTube video editing', 'Structure, pacing, graphics and sound for long-form.'],
  ['Instagram Reels editing', 'Vertical edits with captions and rhythm.'],
  ['YouTube Shorts editing', 'Quick hooks and tight cuts.'],
  ['Podcast editing', 'Clean audio, camera switching and clips.'],
  ['Social media video editing', 'Versions sized for each platform.'],
  ['Promotional videos', 'Clear edits that present your product or event.'],
];

export default function App() {
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-20 border-b border-line bg-ink/85 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 px-5 py-3">
          <a href="#top" className="font-display text-xl font-extrabold">{site.name}</a>
          <div className="flex gap-4 text-sm text-fog sm:gap-7">{nav.map(([l, id]) => <a key={id} href={`#${id}`} className="hover:text-amber">{l}</a>)}</div>
        </nav>
      </header>
      <main id="top">
        <div className="cinema flex min-h-screen flex-col justify-center px-5 pt-20">
          <div className="mx-auto w-full max-w-6xl">
            <h1 className="max-w-4xl text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-7xl lg:text-8xl">I Turn Raw Footage Into Engaging Stories.</h1>
            <p className="mt-6 max-w-2xl text-lg text-fog">Professional Video Editor | YouTube Videos | Reels | Shorts | Social Media Content</p>
            <div className="mt-8 flex flex-wrap gap-3"><a href="#work" className="btn-main">View My Work</a><a href="#contact" className="btn-ghost">Contact Me</a></div>
            {/* Editing timeline */}
            <div aria-hidden="true" className="relative mt-16 space-y-1.5">
              {[[3, 5, 2, 4], [6, 2, 5, 3], [4, 7, 3]].map((row, i) => (
                <div key={i} className="flex h-5 gap-1.5">{row.map((w, j) => <div key={j} style={{ flex: w }} className={`rounded-sm ${['bg-amber/40', 'bg-teal/35', 'bg-white/10'][i]}`} />)}</div>
              ))}
              <div className="playhead absolute -top-3 bottom-[-12px] w-0.5 bg-white" />
            </div>
          </div>
        </div>
        <Portfolio />
        <Section id="about" title="About me">
          <p className="max-w-3xl text-xl leading-relaxed text-zinc-300 md:text-2xl">I’m a passionate video editor who cares about the story first. I shape footage with engaging visuals, smooth transitions, considered sound design and careful, professional editing, so viewers keep watching.</p>
          <h2 className="mb-6 mt-16 text-3xl font-extrabold">My skills</h2>
          <ul className="flex flex-wrap gap-3">{skills.map((s) => <li key={s} className="rounded-md border border-line bg-coal px-4 py-2">{s}</li>)}</ul>
        </Section>
        <Section id="services" title="Services">
          <div className="grid gap-x-12 md:grid-cols-2">{services.map(([t, d]) => (
            <div key={t} className="border-t border-line py-6 transition hover:border-amber"><h3 className="text-2xl font-semibold">{t}</h3><p className="mt-1 text-fog">{d}</p></div>
          ))}</div>
        </Section>
        <Contact />
      </main>
      <footer className="border-t border-line px-5 py-10 text-center text-fog">
        <p className="font-display text-2xl text-white">{site.name}</p>
        <div className="my-4 flex justify-center gap-5"><Links className="hover:text-amber" /></div>
        <p className="text-sm">© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
      </footer>
    </>
  );
}
