interface EmailBinding {
  send(message: {
    to: string;
    from: string;
    replyTo?: string;
    subject: string;
    text: string;
    html: string;
  }): Promise<{ messageId: string }>;
}

interface Env {
  EMAIL: EmailBinding;
}

// shortcut: goes to the verified inbox that support@changeimageshape.com forwards to,
// because the Workers Free plan rejects support@ itself as a recipient; switch to
// support@ after verifying it as a Cloudflare destination address.
const RECIPIENT = 'gobinda3113@gmail.com';
const SENDER = 'support@changeimageshape.com';
const ALLOWED_ORIGINS = new Set(['https://changeimageshape.com', 'https://www.changeimageshape.com']);
const MAX_BODY_BYTES = 10_000;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });

const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const clean = (value: unknown, maxLength: number) =>
  typeof value === 'string' ? value.trim().slice(0, maxLength) : '';

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    if (request.method !== 'POST') return json({ success: false, message: 'Method not allowed' }, 405);

    const origin = request.headers.get('Origin');
    if (origin && !ALLOWED_ORIGINS.has(origin)) return json({ success: false, message: 'Forbidden' }, 403);

    if (!(request.headers.get('Content-Type') || '').toLowerCase().startsWith('application/json')) {
      return json({ success: false, message: 'Unsupported media type' }, 415);
    }

    const raw = await request.text();
    if (raw.length > MAX_BODY_BYTES) return json({ success: false, message: 'Message is too long' }, 413);

    let data: Record<string, unknown>;
    try {
      const parsed: unknown = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('not an object');
      data = parsed as Record<string, unknown>;
    } catch {
      return json({ success: false, message: 'Invalid request' }, 400);
    }

    // Honeypot: pretend success so bots get no signal.
    if (clean(data.website, 200)) return json({ success: true });

    const name = clean(data.name, 100);
    const email = clean(data.email, 254);
    const subject = clean(data.subject, 150).replace(/[\r\n]+/g, ' ');
    const message = clean(data.message, 5000);

    if (!name || !email || !subject || !message) {
      return json({ success: false, message: 'Please fill in all fields.' }, 400);
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return json({ success: false, message: 'Please enter a valid email address.' }, 400);
    }

    const text = `New contact form submission\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`;
    const html =
      `<h2>New contact form submission</h2>` +
      `<p><strong>Name:</strong> ${escapeHtml(name)}<br>` +
      `<strong>Email:</strong> ${escapeHtml(email)}<br>` +
      `<strong>Subject:</strong> ${escapeHtml(subject)}</p>` +
      `<p style="white-space:pre-wrap">${escapeHtml(message)}</p>`;

    try {
      await env.EMAIL.send({
        to: RECIPIENT,
        from: SENDER,
        replyTo: email,
        subject: `Contact form: ${subject}`,
        text,
        html,
      });
      return json({ success: true });
    } catch (err) {
      console.error('Contact form send failed:', err);
      return json(
        { success: false, message: 'Could not send your message. Please email support@changeimageshape.com directly.' },
        502,
      );
    }
  },
};
