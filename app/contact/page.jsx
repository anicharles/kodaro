import { PageHero, GlobeCard } from '@/components/ui';
import ContactForm from '@/components/ContactForm';
export const metadata = { title: 'Contact' };

export default async function Contact({ searchParams }) {
  const { plan } = await searchParams;
  return (
    <>
      <PageHero tag="Contact" title="Let’s start your project" text="Share a few details and we’ll reply with questions or a proposed next step." />
      <section className="section contact"><ContactForm plan={plan} /><GlobeCard /></section>
    </>
  );
}
