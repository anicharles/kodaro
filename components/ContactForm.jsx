'use client';
import { useState } from 'react';
import { site, plans } from '@/lib/site';

export default function ContactForm({ plan }) {
  const [status, setStatus] = useState({ state: 'idle' });

  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus({ state: 'sending' });
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      const body = await res.json();
      if (!res.ok) return setStatus({ state: 'error', message: body.error });
      form.reset();
      setStatus({ state: 'sent' });
    } catch {
      setStatus({ state: 'error', message: 'Network problem. Please try again.' });
    }
  }

  return (
    <form className="card form" onSubmit={submit}>
      <div className="row">
        <label>Name<input name="name" required maxLength={100} autoComplete="name" /></label>
        <label>Email<input name="email" type="email" required maxLength={200} autoComplete="email" /></label>
      </div>
      <label>Plan
        <select name="plan" defaultValue={plans.some(p => p.name === plan) ? plan : 'Not sure'}>
          {[...plans.map(p => p.name), 'Not sure'].map(n => <option key={n}>{n}</option>)}
        </select>
      </label>
      <label>Project details<textarea name="message" rows={6} required minLength={10} maxLength={5000} /></label>
      <input name="website" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button className="btn" disabled={status.state === 'sending'}>{status.state === 'sending' ? 'Sending…' : 'Send message'}</button>
      <p role="status" className={status.state}>
        {status.state === 'sent' && 'Message sent. We’ll be in touch soon.'}
        {status.state === 'error' && <>{status.message} You can also email <a href={`mailto:${site.email}`}>{site.email}</a>.</>}
      </p>
    </form>
  );
}
