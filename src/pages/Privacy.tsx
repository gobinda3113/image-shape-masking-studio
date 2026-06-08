import { useEffect } from 'react';

export function PrivacyPage() {
  useEffect(() => {
    const bc = document.getElementById('privacy-bc-schema');
    if (!bc) {
      const s = document.createElement('script');
      s.id = 'privacy-bc-schema';
      s.type = 'application/ld+json';
      s.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://changeimageshape.com/' },
          { '@type': 'ListItem', position: 2, name: 'Privacy Policy', item: 'https://changeimageshape.com/privacy' },
        ],
      });
      document.head.appendChild(s);
    }
  }, []);
  return (
    <main>
      <section className="page-section">
        <div className="container" style={{ maxWidth: 720 }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <div className="eyebrow" style={{ marginBottom: 12 }}>Legal</div>
            <h1 className="display-lg" style={{ marginBottom: 12 }}>Privacy Policy</h1>
            <p className="text-muted" style={{ fontSize: 16, lineHeight: 1.6 }}>
              Your data stays yours. We keep nothing.
            </p>
          </div>

          <div className="blog-content">
            <h2>Local-first by design</h2>
            <p>
              Change Image Shape is a local-first application. Every image you upload is processed
              entirely inside your browser using the HTML5 Canvas API. We never see, store, or
              transmit your images. There is no backend server, no database, and no file upload.
            </p>

            <h2>What we collect</h2>
            <p>Nothing. The application is a static bundle of HTML, CSS, and JavaScript served from a CDN. We do not run analytics, set cookies, or track your activity.</p>

            <h2>Cookies</h2>
            <p>We do not use cookies. Your theme preference (light/dark) is stored in your browser's localStorage and never transmitted to any server.</p>

            <h2>Third-party services</h2>
            <p><strong>Google Fonts</strong> — Font files are loaded from Google's servers. Your browser may connect to fonts.googleapis.com and fonts.gstatic.com to fetch font files. Google's privacy policy applies to those requests.</p>
            <p><strong>Google Analytics</strong> — We use Google Analytics (GA4) to understand aggregate usage patterns such as page views and session counts. This data is anonymized and does not include your images or personal files. You can opt out using browser extensions like uBlock Origin or the Google Analytics Opt-out Add-on. Google's privacy policy applies.</p>
            <p>No other third-party scripts, embeds, or resources are loaded.</p>

            <h2>Data retention</h2>
            <p>We do not retain any data. Images exist only in your browser's memory while the page is open. Refreshing or closing the page will remove all loaded images. No copies are stored on any server.</p>

            <h2>Children's privacy</h2>
            <p>Our service is not directed at children under 13. We do not knowingly collect any information from children. If you believe a child has used this service, please contact us.</p>

            <h2>Changes</h2>
            <p>This policy may be updated occasionally. Continued use after changes constitutes acceptance of the updated policy.</p>

            <h2>Contact</h2>
            <p>If you have questions about this policy, please reach out through our contact form.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
