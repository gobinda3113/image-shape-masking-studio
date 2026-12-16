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
        <div className="container" style={{ maxWidth: 760 }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <div className="eyebrow" style={{ marginBottom: 12 }}>Legal</div>
            <h1 className="display-lg" style={{ marginBottom: 12 }}>Terms of Service</h1>
            <p className="text-muted" style={{ fontSize: 16, lineHeight: 1.6 }}>
              Last updated: October 2026 · Free to use, private by design, yours to keep.
            </p>
          </div>

          <div className="blog-content">
            <h2>1. Agreement to Terms</h2>
            <p>
              By accessing or using Change Image Shape (https://changeimageshape.com), you agree to be bound by these Terms of Service. If you do not agree to all terms and conditions set forth herein, you must discontinue use of the service immediately. These Terms constitute a legally binding agreement between you and Change Image Shape, operated by Gobinda Adhikari.
            </p>

            <h2>2. Permitted Use and Commercial License</h2>
            <p>
              Change Image Shape is provided as a 100% free, web-based image shape masking, cropping, and compression utility. You are granted a non-exclusive, worldwide, royalty-free license to use the service for both personal and commercial purposes. You may freely use the images created with this tool for:
            </p>
            <ul>
              <li>Personal avatars, social media profile pictures, and banner headers</li>
              <li>Commercial marketing assets, advertising campaigns, and website UI designs</li>
              <li>Product packaging, physical merchandise, sticker printing, and Etsy listings</li>
              <li>Client design deliverables, presentations, and educational materials</li>
            </ul>
            <p>No attribution, credit, or backlink to Change Image Shape is required for commercial use of exported assets.</p>

            <h2>3. Local-First Processing and Data Ownership</h2>
            <p>
              Change Image Shape operates strictly on a local-first architecture. All photo masking, resizing, filtering, and compression algorithms execute client-side directly within your web browser using HTML5 Canvas and WebAssembly. We never upload, inspect, transmit, store, or sell your original or cropped images.
            </p>
            <p>
              You retain 100% exclusive intellectual property ownership of all photographs, illustrations, graphics, and source files loaded into the application. We claim zero rights or ownership over your visual content.
            </p>

            <h2>4. Prohibited Uses</h2>
            <p>You agree not to use the application to process or generate:</p>
            <ul>
              <li>Content that violates applicable local, state, national, or international laws or regulations</li>
              <li>Images that infringe upon the intellectual property, copyright, trademark, or privacy rights of third parties</li>
              <li>Child sexual abuse material (CSAM), hate speech, harassment, or unlawful defamatory material</li>
              <li>Automated bot traffic or denial-of-service attempts targeting our web infrastructure or domain</li>
            </ul>

            <h2>5. Intellectual Property Rights</h2>
            <p>
              The Change Image Shape software, user interface design, logo marks, website copy, tutorials, and custom SVG shape library are protected by copyright and intellectual property laws. You may not reverse-engineer, decompile, redistribute, or frame the service without prior written authorization from the creator.
            </p>

            <h2>6. Disclaimer of Warranties</h2>
            <p>
              The service is provided on an "AS IS" and "AS AVAILABLE" basis without warranties of any kind, either express or implied, including but not limited to warranties of merchantability, fitness for a particular purpose, or non-infringement. We make no warranty that the service will meet your exact requirements, operate without interruptions, or be error-free across all browser versions.
            </p>

            <h2>7. Limitation of Liability</h2>
            <p>
              In no event shall Change Image Shape or its developer be liable for any direct, indirect, incidental, special, consequential, or punitive damages arising from your access to, use of, or inability to use the service, including data loss, loss of profits, or business interruption, even if advised of the possibility of such damages.
            </p>

            <h2>8. Third-Party Dependencies and Open Source</h2>
            <p>
              This web application incorporates open-source software libraries, including React, JSZip, and @jsquash WebAssembly codecs. Each library is governed by its respective open-source license. Third-party services including Google AdSense and Google Analytics operate under their respective terms and privacy policies.
            </p>

            <h2>9. Modifications to Terms</h2>
            <p>
              We reserve the right to revise or update these Terms of Service at any time. Any changes will be posted on this page with an updated revision date. Your continued use of the website following any changes signifies your acceptance of the revised Terms.
            </p>

            <h2>10. Contact Us</h2>
            <p>
              If you have any questions, concerns, or inquiries regarding these Terms of Service, please reach out via our <a href="/contact/">contact form</a> or email us at <a href="mailto:support@changeimageshape.com">support@changeimageshape.com</a>.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
