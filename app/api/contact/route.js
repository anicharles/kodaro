const fail = (error, status) => Response.json({ error }, { status });

export async function POST(request) {
  let body;
  try { body = await request.json(); } catch { return fail('Invalid request.', 400); }
  const clean = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
  if (clean(body?.website, 200)) return Response.json({ ok: true }); // honeypot: silently drop bots
  const name = clean(body?.name, 100).replace(/[\r\n]+/g, ' ');
  const email = clean(body?.email, 200);
  const plan = clean(body?.plan, 50);
  const message = clean(body?.message, 5000);
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 10)
    return fail('Please add your name, a valid email and at least 10 characters.', 400);

  const { RESEND_API_KEY, CONTACT_TO, CONTACT_FROM } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO || !CONTACT_FROM) return fail('The form is not connected to email yet.', 503);

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: CONTACT_FROM, to: CONTACT_TO, reply_to: email, subject: `New enquiry from ${name}`, text: `${name} <${email}>\nPlan: ${plan}\n\n${message}` }),
  }).catch(() => null);
  return res?.ok ? Response.json({ ok: true }) : fail('We could not send your message.', 502);
}
