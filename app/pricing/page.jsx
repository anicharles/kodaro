import { PageHero, Heading, Plans, CTA } from '@/components/ui';
import { plans, faqs } from '@/lib/site';
export const metadata = { title: 'Pricing' };

export default function Pricing() {
  return (
    <>
      <PageHero tag="Pricing" title="Simple, upfront pricing" text="Starting prices in USD. Your final quote depends on scope." />
      <section className="section"><Plans plans={plans} /></section>
      <section className="section">
        <Heading tag="FAQ" title="Good questions" sub="straight answers" />
        <div className="faqs">{faqs.map(([q, a]) => <details className="card" key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
      </section>
      <CTA />
    </>
  );
}
