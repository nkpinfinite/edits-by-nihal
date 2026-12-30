import { useEffect, useRef, useState } from 'react';
import { categories, projects } from './config';
import { Section } from './ui';

const vertical = (p) => p.category === categories[1] || p.category === categories[2];
const thumbOf = (p) => p.thumb || (p.type === 'youtube' && p.id ? `https://i.ytimg.com/vi/${p.id}/hqdefault.jpg` : '');
const embed = {
  youtube: (id) => `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`,
  vimeo: (id) => `https://player.vimeo.com/video/${id}?autoplay=1`,
  instagram: (id) => `https://www.instagram.com/reel/${id}/embed/`,
};

function Card({ p, onPlay }) {
  return (
    <button onClick={() => onPlay(p)} className="group text-left">
      <div className="cinema relative aspect-video overflow-hidden rounded-lg border border-line group-hover:border-amber">
        {thumbOf(p) && <img src={thumbOf(p)} alt="" loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />}
        <span className="absolute inset-0 grid place-items-center">
          <span className="grid h-14 w-14 place-items-center rounded-full bg-black/60 text-amber transition group-hover:scale-110 group-hover:bg-amber group-hover:text-ink">▶</span>
        </span>
      </div>
      <h3 className="mt-3 text-xl font-semibold">{p.title}</h3>
      <p className="text-fog">{p.text}</p>
      <p className="mt-1 text-sm text-teal">{p.category}</p>
    </button>
  );
}

function Player({ p, onClose }) {
  const ref = useRef(null);
  useEffect(() => { ref.current.showModal(); }, []);
  return (
    <dialog ref={ref} onClose={onClose} className={`pop w-[92vw] rounded-lg border border-line bg-coal p-3 text-white backdrop:bg-black/90 ${vertical(p) ? 'max-w-sm' : 'max-w-4xl'}`}>
      <div className="mb-2 flex items-center justify-between gap-4">
        <h3 className="font-semibold">{p.title}</h3>
        <button onClick={() => ref.current.close()} className="btn-ghost !px-3 !py-1">Close</button>
      </div>
      <div className={`grid place-items-center bg-black ${vertical(p) ? 'aspect-[9/16] max-h-[75vh] w-full' : 'aspect-video'}`}>
        {!p.id ? <p className="p-6 text-center text-fog">This video is coming soon.</p>
          : p.type === 'file' ? <video src={p.id} poster={p.thumb} controls autoPlay playsInline className="h-full w-full" />
          : <iframe src={embed[p.type](p.id)} title={p.title} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen className="h-full w-full" />}
      </div>
    </dialog>
  );
}

export default function Portfolio() {
  const [filter, setFilter] = useState('All');
  const [active, setActive] = useState(null);
  const list = filter === 'All' ? projects : projects.filter((p) => p.category === filter);
  return (
    <Section id="work" title="My portfolio">
      <div className="mb-8 flex flex-wrap gap-2">
        {['All', ...categories].map((c) => (
          <button key={c} aria-pressed={filter === c} onClick={() => setFilter(c)}
            className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${filter === c ? 'border-amber bg-amber text-ink' : 'border-line text-fog hover:text-white'}`}>{c}</button>
        ))}
      </div>
      {list.length ? (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">{list.map((p) => <Card key={p.title} p={p} onPlay={setActive} />)}</div>
      ) : <p className="text-fog">New work in this category is coming soon.</p>}
      {active && <Player p={active} onClose={() => setActive(null)} />}
    </Section>
  );
}
