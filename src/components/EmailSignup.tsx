import { useEffect, useState } from 'react';
import { CheckCircle2, AlertCircle, Download, Mail, Users } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

interface StoredSubscriber {
  email: string;
  name: string;
  city: string;
  joinedAt: string;
}

const STORAGE_KEY = 'subharmonic_sessions_subscribers_v1';

function readSubscribers(): StoredSubscriber[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function EmailSignup() {
  const { emailCapture } = siteConfig;
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [subscribers, setSubscribers] = useState<StoredSubscriber[]>([]);
  const [showList, setShowList] = useState(false);

  useEffect(() => {
    setSubscribers(readSubscribers());
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot.trim().length > 0) return; // silent spam trap

    const cleanedEmail = email.trim().toLowerCase();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(cleanedEmail)) {
      setStatus({ type: 'error', message: 'Please enter a valid email address.' });
      return;
    }

    setSubmitting(true);
    setStatus(null);

    const payload: StoredSubscriber = {
      email: cleanedEmail,
      name: name.trim(),
      city: city.trim(),
      joinedAt: new Date().toISOString(),
    };

    try {
      if (emailCapture.webhookUrl) {
        const res = await fetch(emailCapture.webhookUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(payload),
        });
        if (!res.ok) {
          throw new Error('Subscription endpoint returned an error.');
        }
      }

      const existing = readSubscribers();
      const alreadyExists = existing.some((s) => s.email === cleanedEmail);
      const updated = alreadyExists ? existing : [payload, ...existing];
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // Ignore storage quota errors
      }
      setSubscribers(updated);
      setEmail('');
      setName('');
      setCity('');
      setStatus({
        type: 'success',
        message: alreadyExists
          ? `${cleanedEmail} is already locked in on the Subharmonic Sessions drop list.`
          : `You’re on the list (${cleanedEmail}). We’ll hit you first when the next Subharmonic Sessions flyer drops.`,
      });
    } catch {
      setStatus({
        type: 'error',
        message: 'Could not reach the signup endpoint right now. Please try again in a moment.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const exportCsv = () => {
    const header = ['email', 'name', 'city', 'joined_at'];
    const rows = subscribers.map((s) =>
      [s.email, s.name, s.city, s.joinedAt]
        .map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`)
        .join(',')
    );
    const csv = [header.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'subharmonic-sessions-email-list.csv';
    link.click();
    URL.revokeObjectURL(url);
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
                  {submitting ? 'Locking In...' : emailCapture.buttonLabel}
                </button>
                <p className="email-form__note">{emailCapture.privacyNote}</p>
              </div>
            </form>
          </div>

          {subscribers.length > 0 && (
            <div className="collector-bar">
              <span className="mono-label">
                <Users size={13} style={{ verticalAlign: '-2px', marginRight: '6px' }} />
                {subscribers.length} {subscribers.length === 1 ? 'EMAIL' : 'EMAILS'} SAVED LOCALLY ON THIS DEVICE
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                <button
                  id="toggle-saved-emails-btn"
                  type="button"
                  className="btn btn--ghost btn--sm"
                  onClick={() => setShowList((v) => !v)}
                >
                  {showList ? 'Hide Collected List' : 'View Collected List'}
                </button>
                <button
                  id="export-emails-csv-btn"
                  type="button"
                  className="btn btn--bone btn--sm"
                  onClick={exportCsv}
                >
                  <Download size={13} aria-hidden="true" />
                  Export CSV
                </button>
              </div>
            </div>
          )}

          {showList && subscribers.length > 0 && (
            <div className="collector-list" aria-label="Locally collected email signups">
              {subscribers.map((sub) => (
                <div key={sub.email} className="collector-list__item">
                  <span>
                    {sub.email}
                    {sub.name ? ` — ${sub.name}` : ''}
                    {sub.city ? ` (${sub.city})` : ''}
                  </span>
                  <span>{new Date(sub.joinedAt).toLocaleDateString()}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
