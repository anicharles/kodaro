import { PageHero, CTA } from '@/components/ui';
import WorkGrid from '@/components/WorkGrid';
export const metadata = { title: 'Works' };

export default function Works() {
  return (
    <>
      <PageHero tag="Works" title="Things we like to build" text="Sample concepts showing the kind of products we take on." />
      <section className="section"><WorkGrid /></section>
      <CTA />
    </>
  );
}
