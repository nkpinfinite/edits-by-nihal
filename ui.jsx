import { site } from './config';

export const Section = ({ id, title, children }) => (
  <section id={id} className="mx-auto max-w-6xl px-5 py-20 md:py-28">
    <h2 className="mb-10 text-4xl font-extrabold tracking-tight md:text-5xl">{title}</h2>
    {children}
  </section>
);

export const links = [
  ['WhatsApp', site.whatsapp && `https://wa.me/${site.whatsapp}`],
  ['Email', site.email && `mailto:${site.email}`],
  ['Instagram', site.instagram],
  ['LinkedIn', site.linkedin],
].filter(([, url]) => url);

export const Links = ({ className }) => links.map(([label, url]) => (
  <a key={label} href={url} target="_blank" rel="noreferrer" className={className}>{label}</a>
));
