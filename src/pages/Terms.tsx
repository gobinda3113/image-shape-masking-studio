import { useEffect } from 'react';

export function TermsPage() {
  useEffect(() => {
    const bc = document.getElementById('terms-bc-schema');
    if (!bc) {
      const s = document.createElement('script');
      s.id = 'terms-bc-schema';
      s.type = 'application/ld+json';
      s.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://changeimageshape.com/' },
          { '@type': 'ListItem', position: 2, name: 'Terms of Service', item: 'https://changeimageshape.com/terms' },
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
            <h1 className="display-lg" style={{ marginBottom: 12 }}>Terms and Conditions</h1>
            <p className="text-muted" style={{ fontSize: 16, lineHeight: 1.6 }}>
              Free to use. Yours to keep.
            </p>
          </div>

          <div className="blog-content">
            <h2>Use of service</h2>
            <p>Change Image Shape is provided as a free, browser-based tool. You may use it for personal and commercial purposes without restriction.</p>

            <h2>User responsibilities</h2>
            <p>You agree not to use this service to process illegal or harmful content. You are solely responsible for the images you process and how you use the resulting output.</p>

            <h2>No warranties</h2>
            <p>This tool is provided "as is" without warranty of any kind, express or implied. We make no guarantees about uptime, accuracy, reliability, or suitability for any particular purpose.</p>

            <h2>Limitation of liability</h2>
            <p>We are not liable for any damages arising from your use or inability to use this tool. All image processing is performed client-side — we have no access to your data and cannot be held responsible for any data loss or corruption.</p>

            <h2>Intellectual property</h2>
            <p>You retain all rights to your original images. The tool's source code, design, and brand are protected under applicable intellectual property laws.</p>

            <h2>Third-party components</h2>
            <p>This software uses open-source libraries including React, JSZip, and others. Each library is used under its respective license.</p>

            <h2>Changes to terms</h2>
            <p>These terms may be updated at any time. Continued use after changes constitutes acceptance of the new terms. We encourage you to review this page periodically.</p>

            <h2>Contact</h2>
            <p>If you have questions about these terms, please reach out through our contact form.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
