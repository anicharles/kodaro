import { PageHero, Button } from '@/components/ui';
export default function NotFound() {
  return <PageHero tag="404" title="Page not found" text="That page doesn’t exist."><div className="actions"><Button href="/">Back home</Button></div></PageHero>;
}
