import { useState, useRef } from 'react';

const SUBMIT_COOLDOWN = 30000;

function SendIcon() { return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>; }
function CheckIcon() { return <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>; }

const inputStyle = {
  width: '100%',
  padding: '11px 16px',
  fontSize: 15,
  borderRadius: 10,
  border: '1px solid var(--color-border)',
  background: 'var(--color-bg)',
  color: 'var(--color-text)',
  outline: 'none',
  boxSizing: 'border-box' as const,
  transition: 'border-color 0.2s, box-shadow 0.2s',
  fontFamily: 'inherit',
};

export function ContactPage() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const lastSubmitRef = useRef(0);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const now = Date.now();
    if (now - lastSubmitRef.current < SUBMIT_COOLDOWN) {
      setErrorMsg(`Please wait ${Math.ceil((SUBMIT_COOLDOWN - (now - lastSubmitRef.current)) / 1000)}s before submitting again.`);
      setStatus('error');
      return;
    }
    lastSubmitRef.current = now;
    setStatus('sending');
    setErrorMsg('');

    const key = import.meta.env.VITE_WEB3FORMS_KEY;
    if (!key) {
      setStatus('error');
      setErrorMsg('Contact form is not configured. Please email gobinda3113@gmail.com directly.');
      return;
    }
    const form = e.currentTarget;
    const formData = new FormData(form);
    formData.append('access_key', key);

    try {
      const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: formData });
      const data = await res.json();
      if (data.success) {
        setStatus('success');
        form.reset();
      } else {
        setStatus('error');
        setErrorMsg(data.message || 'Submission failed');
      }
    } catch {
      setStatus('error');
      setErrorMsg('Network error — please try again');
    }
  };

  return (
    <main>
      <section className="page-section">
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: 560, margin: '0 auto 40px' }}>
            <h1 className="display-lg" style={{ fontSize: 'clamp(26px, 3.5vw, 38px)', marginBottom: 8 }}>Get In Touch</h1>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, marginBottom: 16 }}>
              <span style={{ width: 40, height: 2, background: 'var(--color-accent)', borderRadius: 1, opacity: 0.4 }} />
              <span style={{ width: 6, height: 6, background: 'var(--color-accent)', borderRadius: '50%', opacity: 0.6 }} />
              <span style={{ width: 40, height: 2, background: 'var(--color-accent)', borderRadius: 1, opacity: 0.4 }} />
            </div>
            <p className="text-muted" style={{ fontSize: 16, lineHeight: 1.7, margin: 0 }}>
              Have a suggestion in mind? We'd love to hear about it.
            </p>
          </div>

          <form onSubmit={handleSubmit} style={{ maxWidth: 600, margin: '0 auto' }}>
            <div style={{
              background: 'var(--color-bg-elevated)',
              border: '1px solid var(--color-border)',
              borderRadius: 20,
              padding: '32px 36px 36px',
              display: 'flex',
              flexDirection: 'column',
              gap: 20,
            }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20 }}>
                <div style={{ flex: '1 1 200px', minWidth: 0 }}>
                  <label htmlFor="contact-name" style={{ display: 'block', fontSize: 14, fontWeight: 500, marginBottom: 6, color: 'var(--color-text)' }}>Your Name <span style={{ color: 'var(--color-accent)' }}>*</span></label>
                  <input id="contact-name" name="name" type="text" required placeholder="Your Name" style={inputStyle} />
                </div>
                <div style={{ flex: '1 1 200px', minWidth: 0 }}>
                  <label htmlFor="contact-email" style={{ display: 'block', fontSize: 14, fontWeight: 500, marginBottom: 6, color: 'var(--color-text)' }}>Email Address <span style={{ color: 'var(--color-accent)' }}>*</span></label>
                  <input id="contact-email" name="email" type="email" required placeholder="your@email.com" style={inputStyle} />
                </div>
              </div>

              <div>
                <label htmlFor="contact-phone" style={{ display: 'block', fontSize: 14, fontWeight: 500, marginBottom: 6, color: 'var(--color-text)' }}>Phone Number</label>
                <input id="contact-phone" name="phone" type="tel" placeholder="+977 98XXXXXXXX" style={inputStyle} />
              </div>

              <div>
                <label htmlFor="contact-subject" style={{ display: 'block', fontSize: 14, fontWeight: 500, marginBottom: 6, color: 'var(--color-text)' }}>Subject <span style={{ color: 'var(--color-accent)' }}>*</span></label>
                <input id="contact-subject" name="subject" type="text" required placeholder="What can we help you with?" style={inputStyle} />
              </div>

              <div>
                <label htmlFor="contact-message" style={{ display: 'block', fontSize: 14, fontWeight: 500, marginBottom: 6, color: 'var(--color-text)' }}>Message <span style={{ color: 'var(--color-accent)' }}>*</span></label>
                <textarea id="contact-message" name="message" required rows={5} placeholder="Tell us about your project..." style={{ ...inputStyle, resize: 'vertical', lineHeight: 1.6 }} />
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                style={{
                  width: '100%',
                  padding: '13px 0',
                  fontSize: 15,
                  fontWeight: 600,
                  border: 'none',
                  borderRadius: 12,
                  background: 'linear-gradient(135deg, var(--color-accent), #ff8a5c)',
                  color: '#fff',
                  cursor: status === 'sending' ? 'not-allowed' : 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  opacity: status === 'sending' ? 0.7 : 1,
                  transition: 'transform 0.15s, box-shadow 0.2s, opacity 0.2s',
                  boxShadow: '0 4px 14px rgba(250, 93, 41, 0.3)',
                  marginTop: 4,
                }}
                onMouseEnter={e => { if (status !== 'sending') { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(250, 93, 41, 0.4)'; }}}
                onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 4px 14px rgba(250, 93, 41, 0.3)'; }}
              >
                {status === 'sending' ? 'Sending...' : status === 'success' ? <><CheckIcon /> Sent Successfully</> : <><SendIcon /> Send Message</>}
              </button>

              {status === 'success' && (
                <p style={{ fontSize: 14, color: '#16a34a', margin: 0, lineHeight: 1.5, padding: '12px 16px', background: 'rgba(22, 163, 74, 0.08)', borderRadius: 10, border: '1px solid rgba(22, 163, 74, 0.15)' }}>
                  Thank you! Your message has been sent successfully. We'll get back to you within 24–48 business hours.
                </p>
              )}

              {status === 'error' && (
                <p style={{ fontSize: 14, color: '#dc2626', margin: 0, lineHeight: 1.5, padding: '12px 16px', background: 'rgba(220, 38, 38, 0.08)', borderRadius: 10, border: '1px solid rgba(220, 38, 38, 0.15)' }}>
                  {errorMsg || 'Something went wrong.'} Please try again or email <strong>gobinda3113@gmail.com</strong>.
                </p>
              )}
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}
