import { PageHero, Heading, Bento, Process, CTA } from '@/components/ui';
export const metadata = { title: 'About' };

const values = [
  ['Plain talk', 'Clear scope, honest timelines and updates you can understand.'],
  ['Ship early', 'You see working software in week one or two, not at the very end.'],
  ['Built to last', 'Readable code and documentation, so you are never locked in.'],
];

export default function About() {
  return (
    <>
      <PageHero tag="About Us" title="Small team, serious builds" text="We are developers who care about the business behind the website as much as the code inside it." />
      <section className="section"><Heading tag="Who we are" title="Human-Centered Web," sub="Built for Production" /><Bento /></section>
      <section className="section">
        <Heading tag="Values" title="How we work" sub="with you" />
        <div className="grid three">{values.map(([t, d]) => <article className="card" key={t}><h3>{t}</h3><p>{d}</p></article>)}</div>
      </section>
      <Process /><CTA />
    </>
  );
}
