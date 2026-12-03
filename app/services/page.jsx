import { PageHero, Heading, ServiceCard, Process, CTA, Button } from '@/components/ui';
import { services } from '@/lib/site';
export const metadata = { title: 'Services' };

export default function Services() {
  return (
    <>
      <PageHero tag="Services" title="Everything from idea to uptime" text="Pick one service or hand us the whole product.">
        <div className="actions"><Button href="/contact">Get a quote</Button><Button href="/pricing" light>View Pricing</Button></div>
      </PageHero>
      <section className="section"><Heading tag="Capabilities" title="Six ways" sub="we can help" /><div className="grid three">{services.map(s => <ServiceCard key={s.slug} s={s} full />)}</div></section>
      <Process /><CTA />
    </>
  );
}
