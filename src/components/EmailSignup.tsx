import { useState } from 'react';
import { CheckCircle2, AlertCircle, Mail } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

interface SignupPayload {
  email: string;
  name: string;
  city: string;
  source: string;
  joinedAt: string;
}

export function EmailSignup() {
  const { emailCapture } = siteConfig;
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot.trim().length > 0) return; // silent spam trap

    const cleanedEmail = email.trim().toLowerCase();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(cleanedEmail)) {
      setStatus({ type: 'error', message: 'Please enter a valid email address.' });
      return;
    }

    const endpoint = (
      (import.meta.env.VITE_EMAIL_WEBHOOK_URL as string | undefined) ||
      emailCapture.webhookUrl ||
      ''
    ).trim();

    if (!endpoint) {
      setStatus({
        type: 'error',
        message: 'Email list signup is being connected right now. Check back shortly.',
      });
      return;
    }

    setSubmitting(true);
    setStatus(null);

    const payload: SignupPayload = {
      email: cleanedEmail,
      name: name.trim(),
      city: city.trim(),
      source: window.location.hash || '#/current',
      joinedAt: new Date().toISOString(),
    };

    try {
      const isGoogleAppsScript = endpoint.includes('script.google.com');

      const res = await fetch(endpoint, {
        method: 'POST',
        redirect: 'follow',
        headers: isGoogleAppsScript
          ? {
              // text/plain avoids a CORS preflight OPTIONS request that Google Apps Script rejects
              'Content-Type': 'text/plain;charset=utf-8',
            }
          : {
              'Content-Type': 'application/json',
              Accept: 'application/json',
            },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error(`Signup request failed (${res.status}).`);
      }

      let duplicate = false;
      try {
        const result = (await res.json()) as { ok?: boolean; duplicate?: boolean; error?: string };
        if (result && result.ok === false) {
          throw new Error(result.error || 'Could not save signup.');
        }
        duplicate = Boolean(result?.duplicate);
      } catch (parseErr) {
        if (parseErr instanceof Error && parseErr.message !== 'Unexpected end of JSON input') {
          // If the endpoint explicitly returned { ok: false }, surface that error
          if (parseErr.message.includes('Invalid') || parseErr.message.includes('Could not save')) {
            throw parseErr;
          }
        }
      }

      setEmail('');
      setName('');
      setCity('');
      setStatus({
        type: 'success',
        message: duplicate
          ? `${cleanedEmail} is already on the Sub Harmonic Sessions email list.`
          : `You’re on the list (${cleanedEmail}). We’ll hit you first when the next Sub Harmonic Sessions flyer drops.`,
      });
    } catch {
      setStatus({
        type: 'error',
        message: 'Could not submit right now. Please try again in a moment.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="email-signup" className="section">
      <div className="container">
        <div className="email-capture">
          <div className="email-capture__grid">
            <div className="email-capture__copy">
              <span className="mono-label mono-label--red">{emailCapture.eyebrow}</span>
              <h2 className="display-h2">{emailCapture.heading}</h2>
              <p>{emailCapture.description}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.25rem' }}>
                <span className="tag">Early Flyer Drops</span>
                <span className="tag">Lineup Reveals</span>
                <span className="tag">Secret Guests</span>
              </div>
            </div>

            <form className="email-form" onSubmit={handleSubmit} noValidate>
              {/* Hidden spam trap */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="shs-website">Leave blank</label>
                <input
                  id="shs-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="field">
                <label className="field__label" htmlFor="signup-email">
                  Email Address *
                </label>
                <input
                  id="signup-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  className="field__input"
                  placeholder="you@domain.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="email-form__row">
                <div className="field">
                  <label className="field__label" htmlFor="signup-name">
                    Name / Alias (Optional)
                  </label>
                  <input
                    id="signup-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    className="field__input"
                    placeholder="First name or handle"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div className="field">
                  <label className="field__label" htmlFor="signup-city">
                    City (Optional)
                  </label>
                  <input
                    id="signup-city"
                    name="city"
                    type="text"
                    autoComplete="address-level2"
                    className="field__input"
                    placeholder="Lafayette, NOLA, BR..."
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                  />
                </div>
              </div>

              {status && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`email-form__status ${
                    status.type === 'success'
                      ? 'email-form__status--success'
                      : 'email-form__status--error'
                  }`}
                >
                  {status.type === 'success' ? (
                    <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
                  ) : (
                    <AlertCircle size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
                  )}
                  <span>{status.message}</span>
                </div>
              )}

              <div className="email-form__submit-row">
                <button
                  id="signup-submit-btn"
                  type="submit"
                  className="btn btn--primary"
                  disabled={submitting}
                >
                  <Mail size={15} aria-hidden="true" />
                  {submitting ? 'Joining...' : emailCapture.buttonLabel}
                </button>
                <p className="email-form__note">{emailCapture.privacyNote}</p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

