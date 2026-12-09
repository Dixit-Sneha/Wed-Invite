'use client';

import { useState } from 'react';
import ScrollReveal from './ScrollReveal';
import weddingData from '@/data/weddingData.json';

export default function RSVP() {
  const { heading, subheading } = weddingData.rsvp;
  const [name, setName] = useState('');
  const [transport, setTransport] = useState('');
  const [attending, setAttending] = useState<'attending' | 'declining' | ''>('');
  const [guests, setGuests] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setStatus('loading');

    try {
      const res = await fetch('/api/rsvp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          transport,
          attending,
          guests: Number(guests),
          message,
          website,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setError(data.error || 'Unable to submit RSVP. Please check your entries.');
        setStatus('idle');
        return;
      }
      setStatus('success');
    } catch {
      setError('Network error while sending RSVP. Please try again.');
      setStatus('idle');
    }
  }

  return (
    <section id="rsvp" className="section flex-col bg-ivory px-6 py-32 relative overflow-hidden">
      {/* Background Mandala */}
      <div className="absolute top-0 right-0 -translate-y-1/3 translate-x-1/3 opacity-5 pointer-events-none">
        <svg viewBox="0 0 400 400" width="600" height="600">
          {Array.from({ length: 24 }).map((_, i) => (
            <path
              key={i}
              d="M200 20 C180 100 180 300 200 380 C220 300 220 100 200 20 Z"
              fill="none"
              stroke="#B98F51"
              strokeWidth="1"
              transform={`rotate(${i * 15} 200 200)`}
            />
          ))}
        </svg>
      </div>

      <ScrollReveal className="relative z-10 w-full max-w-xl mx-auto text-center mb-16">
        <h2 className="font-display text-[clamp(42px,8vw,64px)] text-ink mb-4">{heading}</h2>
        <p className="text-ink-soft text-sm tracking-widest uppercase">{subheading}</p>
        <div className="ornament-line mt-8 max-w-[200px] mx-auto" />
      </ScrollReveal>

      <ScrollReveal delay={0.1} className="relative z-10 w-full max-w-md mx-auto">
        <div
          className="bg-white p-8 md:p-12 rounded-lg"
          style={{
            border: '1px solid rgba(185,143,81,0.3)',
            boxShadow: '0 20px 40px rgba(0,0,0,0.05)',
          }}
        >
          {status === 'success' ? (
            <div className="text-center py-10">
              <svg viewBox="0 0 40 40" className="w-16 h-16 mx-auto text-gold mb-6" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M10 20 L16 26 L30 14" />
                <circle cx="20" cy="20" r="18" strokeWidth="1" />
              </svg>
              <h3 className="font-display text-3xl text-ink mb-2">Received with Joy</h3>
              <p className="text-ink-soft text-sm">Thank you for letting us know. We look forward to seeing you.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-6 text-left">
              <div className="relative group">
                <input
                  id="rsvp-name"
                  required
                  type="text"
                  placeholder=" "
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="peer w-full border-b border-gold/40 bg-transparent px-0 py-3 text-ink focus:border-gold focus:outline-none focus:ring-0 transition-colors"
                />
                <label
                  htmlFor="rsvp-name"
                  className="absolute left-0 top-3 -translate-y-6 text-xs text-ink-soft transition-all peer-placeholder-shown:translate-y-0 peer-placeholder-shown:text-base peer-focus:-translate-y-6 peer-focus:text-xs peer-focus:text-gold uppercase tracking-widest"
                >
                  Full Name
                </label>
              </div>

              <div className="relative group pt-4">
                <select
                  required
                  aria-label="Mode of Transport"
                  value={transport}
                  onChange={(e) => setTransport(e.target.value)}
                  className="w-full border-b border-gold/40 bg-transparent px-0 py-3 text-ink focus:border-gold focus:outline-none appearance-none uppercase tracking-widest text-sm"
                >
                  <option value="" disabled>
                    Mode of Transport
                  </option>
                  <option value="Own Vehicle">Own Vehicle</option>
                  <option value="Bus">Bus</option>
                  <option value="Train">Train</option>
                  <option value="Flight">Flight</option>
                </select>
                <div className="absolute right-0 top-1/2 pointer-events-none mt-2 text-gold">
                  <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
                    <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>

              <div className="flex gap-6">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="radio"
                    name="attending"
                    value="attending"
                    required
                    checked={attending === 'attending'}
                    onChange={() => setAttending('attending')}
                    className="hidden peer"
                  />
                  <div className="w-4 h-4 rounded-full border border-gold peer-checked:bg-gold transition-colors flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-white opacity-0 peer-checked:opacity-100 transition-opacity" />
                  </div>
                  <span className="text-sm text-ink-soft group-hover:text-ink transition-colors uppercase tracking-widest">
                    Attending
                  </span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="radio"
                    name="attending"
                    value="declining"
                    checked={attending === 'declining'}
                    onChange={() => setAttending('declining')}
                    className="hidden peer"
                  />
                  <div className="w-4 h-4 rounded-full border border-gold peer-checked:bg-gold transition-colors flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-white opacity-0 peer-checked:opacity-100 transition-opacity" />
                  </div>
                  <span className="text-sm text-ink-soft group-hover:text-ink transition-colors uppercase tracking-widest">
                    Regretfully Declining
                  </span>
                </label>
              </div>

              <div className="relative group pt-4">
                <select
                  required
                  aria-label="Number of Guests"
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full border-b border-gold/40 bg-transparent px-0 py-3 text-ink focus:border-gold focus:outline-none appearance-none uppercase tracking-widest text-sm"
                >
                  <option value="" disabled>
                    Number of Guests
                  </option>
                  <option value="1">Just Me</option>
                  <option value="2">Two</option>
                  <option value="3">Three</option>
                  <option value="4">Four</option>
                </select>
                <div className="absolute right-0 top-1/2 pointer-events-none mt-2 text-gold">
                  <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
                    <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>

              <div className="relative group pt-2">
                <textarea
                  id="rsvp-message"
                  rows={3}
                  placeholder=" "
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="peer w-full border-b border-gold/40 bg-transparent px-0 py-3 text-ink focus:border-gold focus:outline-none focus:ring-0 transition-colors resize-none"
                />
                <label
                  htmlFor="rsvp-message"
                  className="absolute left-0 top-5 -translate-y-6 text-xs text-ink-soft transition-all peer-placeholder-shown:translate-y-0 peer-placeholder-shown:text-base peer-focus:-translate-y-6 peer-focus:text-xs peer-focus:text-gold uppercase tracking-widest"
                >
                  Leave a Message
                </label>
              </div>

              <div className="hidden" aria-hidden="true">
                <label htmlFor="rsvp-website">Website</label>
                <input
                  id="rsvp-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              {error && <p className="text-xs text-red-700">{error}</p>}

              <button
                type="submit"
                disabled={status === 'loading'}
                className="mt-6 w-full border border-gold bg-gold text-white px-8 py-4 text-xs uppercase tracking-[0.3em] hover:bg-gold-dark hover:border-gold-dark transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex justify-center"
              >
                {status === 'loading' ? (
                  <svg className="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                ) : (
                  'Send RSVP'
                )}
              </button>
            </form>
          )}
        </div>
      </ScrollReveal>
    </section>
  );
}
