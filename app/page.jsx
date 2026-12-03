import Link from 'next/link';
import { Tag, Button, Heading, Ribbons, Bento, Process, ServiceCard, WorkCard, Plans, CTA } from '@/components/ui';
import { services, works, plans } from '@/lib/site';

export default function Home() {
  return (
    <>
      <section className="hero">
        <Ribbons />
        <div className="hero-in">
          <Tag spark>Technology Solutions Partner</Tag>
          <h1>
            We Build the Software Behind
            <br /> Your Next Big Move.
            <span className="chip" aria-hidden="true">
              <b>&lt;/&gt;</b>
              <b>N</b>
              <b>JS</b>
            </span>
          </h1>
          <p>
            From discovery to deployment, we plug into your business to design,
            build and launch software products your users actually enjoy.
          </p>
          <div className="actions">
            <Button href="/services">Explore Services</Button>
            <Button href="/pricing" light>
              View Pricing Plans
            </Button>
          </div>
        </div>
        <a href="#about" className="scroll">
          Scroll for more <i>↓</i>
        </a>
      </section>

      <section className="section" id="about">
        <Heading
          tag="About Us"
          title="Engineering Digital Solutions,"
          sub="Built for Production"
        >
          <Button href="/about" light>
            More about us
          </Button>
        </Heading>
        <Bento />
      </section>

      <section className="section">
        <Heading tag="Services" title="What we build" sub="end to end">
          <Button href="/services" light>
            All services
          </Button>
        </Heading>
        <div className="grid three">
          {services.slice(0, 3).map((s) => (
            <ServiceCard key={s.slug} s={s} />
          ))}
        </div>
      </section>

      <section className="section">
        <Heading tag="Works" title="Selected projects" sub="and concepts">
          <Button href="/works" light>
            View all
          </Button>
        </Heading>
        <div className="grid three">
          {works.slice(0, 3).map((w) => (
            <WorkCard key={w.title} w={w} />
          ))}
        </div>
      </section>

      <Process />

      <section className="section">
        <Heading
          tag="Pricing"
          title="Clear starting points"
          sub="no hidden extras"
        >
          <Link className="more" href="/pricing">
            Pricing details →
          </Link>
        </Heading>
        <Plans plans={plans} />
      </section>
      <CTA />
    </>
  );
}
