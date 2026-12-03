import Link from 'next/link';
import { site, stats, quote, steps } from '@/lib/site';

export const Tag = ({ children, spark }) => <span className="tag"><i>{spark ? '✦' : '•'}</i>{children}</span>;

export const Button = ({ href, light, children }) => <Link href={href} className={light ? 'btn light' : 'btn'}>{children}</Link>;

export const Heading = ({ tag, title, sub, children }) => (
  <div className="heading">
    <div><Tag>{tag}</Tag><h2>{title}{sub && <span>{sub}</span>}</h2></div>
    {children}
  </div>
);

export function PageHero({ tag, title, text, children }) {
  return (
    <section className="hero small">
      <Ribbons />
      <div className="hero-in">
        <Tag spark>{tag}</Tag><h1>{title}</h1><p>{text}</p>{children}
      </div>
    </section>
  );
}

export const Ribbons = () => (
  <div className="ribbons" aria-hidden="true"><b className="r1" /><b className="r2" /><b className="r3" /><b className="r4" /></div>
);

export function GlobeCard() {
  return (
    <div className="globe-card">
      <span className="pill-dark"><i />Available for worldwide projects</span>
      <h3>Based in <em>{site.city}</em></h3>
      <Button href="/contact">Start a Project</Button>
      <div className="globe"><img src="/globe.svg" alt="" /></div>
    </div>
  );
}

export function Bento() {
  return (
    <div className="bento">
      <GlobeCard />
      <div className="stack">
        <div className="card stat">
          <p>Trusted by growing teams to take products from idea to production.</p>
          <small>{stats.note}</small>
          <strong aria-hidden="true">{stats.clients}</strong>
        </div>
        <figure className="card quote">
          <div className="avatar" aria-hidden="true">YN</div>
          <div><blockquote>“{quote.text}”</blockquote><figcaption><b>{quote.name}</b> | {quote.role}</figcaption></div>
        </figure>
      </div>
    </div>
  );
}

export const Process = () => (
  <section className="section">
    <Heading tag="Process" title="Four steps," sub="no mystery" />
    <ol className="grid four">
      {steps.map(([t, d], i) => <li className="card" key={t}><span className="num">0{i + 1}</span><h3>{t}</h3><p>{d}</p></li>)}
    </ol>
  </section>
);

export const ServiceCard = ({ s, full }) => (
  <article className="card service" id={s.slug}>
    <span className="icon" aria-hidden="true">{s.icon}</span>
    <h3>{s.title}</h3><p>{s.text}</p>
    {full && <ul className="checks">{s.items.map(i => <li key={i}>{i}</li>)}</ul>}
    {full ? <Link className="more" href="/contact">Discuss this →</Link> : <Link className="more" href={`/services#${s.slug}`}>Learn more →</Link>}
  </article>
);

export const WorkCard = ({ w }) => (
  <article className="card work">
    <div className={`shot ${w.tone}`} aria-hidden="true">
      <div className="window"><div className="dots"><i /><i /><i /></div><b>{w.title}</b><s /><s /><div className="tiles"><u /><u /><u /></div></div>
    </div>
    <div className="meta"><span>{w.cat} · Concept</span><h3>{w.title}</h3><p>{w.text}</p></div>
  </article>
);

export const Plans = ({ plans }) => (
  <div className="grid three plans">
    {plans.map(p => (
      <article key={p.name} className={p.featured ? 'card plan featured' : 'card plan'}>
        <div className="plan-top"><h3>{p.name}</h3>{p.featured && <span className="badge">Popular</span>}</div>
        <div className="price">{p.price}</div><small>{p.unit}</small>
        <p>{p.text}</p>
        <ul className="checks">{p.items.map(i => <li key={i}>{i}</li>)}</ul>
        <Button href={`/contact?plan=${p.name}`} light={!p.featured}>Choose {p.name}</Button>
      </article>
    ))}
  </div>
);

export const CTA = () => (
  <section className="cta">
    <Ribbons />
    <div><h2>Have something to build?</h2><p>Tell us about it and we’ll reply with next steps.</p>
      <div className="actions"><Button href="/contact">Start a Project</Button><Button href="/works" light>See our works</Button></div></div>
  </section>
);
