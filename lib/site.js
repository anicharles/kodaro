// All brand copy lives here. Items marked "placeholder" must be replaced with real data before launch.
export const site = {
  name: 'Kodaro',
  email: 'hello@kodaro.example', // placeholder
  city: 'Lagos, Nigeria',
  tagline: 'Web development agency',
};

export const nav = [
  ['Home', '/'], ['About', '/about'], ['Services', '/services'],
  ['Works', '/works'], ['Pricing', '/pricing'],
];

export const stats = { clients: '00+', note: 'Placeholder figure: add your real client count' };

export const quote = {
  text: 'Good software feels obvious, because the hard work is hidden.',
  name: 'Your Name', role: `Lead Developer, ${site.name}`,
};

export const services = [
  { icon: '</>', slug: 'web', title: 'Websites & Landing Pages', text: 'Fast, search-friendly marketing sites that turn visitors into enquiries.', items: ['Next.js & React', 'CMS integration', 'SEO and analytics'] },
  { icon: '◫', slug: 'apps', title: 'Web Apps & SaaS', text: 'Dashboards, portals and subscription products, from first sketch to production.', items: ['Auth and roles', 'Billing flows', 'Admin tooling'] },
  { icon: '₦', slug: 'commerce', title: 'E-commerce & Payments', text: 'Storefronts and checkouts that stay reliable when traffic spikes.', items: ['Paystack, Flutterwave, Stripe', 'Order management', 'Ticketing and bookings'] },
  { icon: '⇄', slug: 'api', title: 'APIs & Integrations', text: 'Connect your tools so data moves without copy and paste.', items: ['REST APIs', 'PHP, Node and Python', 'Third-party services'] },
  { icon: '✦', slug: 'ai', title: 'AI & Automation', text: 'Practical AI features and workflows that remove repetitive work.', items: ['Chat assistants', 'Document processing', 'Workflow automation'] },
  { icon: '♥', slug: 'care', title: 'Care & Maintenance', text: 'Updates, monitoring and steady improvements after launch.', items: ['Backups and security', 'Performance tuning', 'Priority fixes'] },
];

export const steps = [
  ['Discover', 'We map your goals, users and constraints, then agree a clear scope.'],
  ['Design', 'Clickable screens you can react to before any heavy build starts.'],
  ['Build', 'Weekly demos on a live preview link, so there are no surprises.'],
  ['Launch', 'Deploy, measure, hand over, and support you after go-live.'],
];

// Sample concept projects (placeholders): replace with real client work.
export const works = [
  { title: 'Gatepass', cat: 'Web App', text: 'Event ticketing with QR check-in and organiser dashboard.', tone: 'red' },
  { title: 'Marketlane', cat: 'E-commerce', text: 'Multi-vendor storefront with split payments.', tone: 'dark' },
  { title: 'Flowdesk', cat: 'Automation', text: 'Back-office workflows that route requests automatically.', tone: 'light' },
  { title: 'Clinicly', cat: 'Web App', text: 'Appointment booking and reminders for small practices.', tone: 'light' },
  { title: 'Harbor & Co', cat: 'Website', text: 'Editorial marketing site with a headless CMS.', tone: 'red' },
  { title: 'Crate', cat: 'E-commerce', text: 'Subscription box checkout and customer portal.', tone: 'dark' },
];

// Example prices (placeholders).
export const plans = [
  { name: 'Launch', price: '$900', unit: 'from, per project', text: 'A sharp site to get you online.', items: ['Up to 5 pages', 'Responsive design', 'Contact form and SEO basics', '2–3 week delivery'] },
  { name: 'Growth', price: '$3,500', unit: 'from, per project', featured: true, text: 'For businesses that sell or manage things online.', items: ['Custom design system', 'CMS or admin dashboard', 'Payments and integrations', '4–6 week delivery', '30 days of support'] },
  { name: 'Product', price: 'Custom', unit: 'scoped together', text: 'SaaS platforms and complex web apps.', items: ['Discovery workshop', 'Architecture and APIs', 'Staged releases', 'Ongoing partnership'] },
];

export const faqs = [
  ['How do payments work?', 'Usually 50% to start and 50% before launch. Larger builds are split by milestone.'],
  ['Who owns the code?', 'You do, once the final invoice is paid.'],
  ['Can you take over an existing site?', 'Yes. We start with a short audit, then fix or rebuild based on what we find.'],
  ['Do you work remotely?', 'Yes. We work with clients anywhere, with calls booked around your time zone.'],
];
