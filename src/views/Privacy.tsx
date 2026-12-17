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
              Last updated: December 14, 2026
            </p>
          </div>

          <div className="blog-content">
            <h2>Who we are</h2>
            <p>
              Change Image Shape is operated by Gobinda Adhikari. If you have any questions about this policy, please reach out through our <a href="/contact/">contact form</a> or email us at <a href="mailto:support@changeimageshape.com">support@changeimageshape.com</a>.
            </p>

            <h2>Chrome extension</h2>
            <p>
              Our Chrome extension follows the same local-first approach as the website. Every image you edit stays on your machine. The extension never sends your images anywhere. It does not track your browsing history, read your tabs, or collect personal information.
            </p>
            <p>The extension stores only the following data locally on your device using Chrome's storage API:</p>
            <ul>
              <li><strong>Daily edit count</strong> — a date and counter to enforce the 3 free edits per day limit. This resets daily and never leaves your browser.</li>
              <li><strong>Premium account status</strong> — if you purchase a premium license, your email and a verification timestamp are cached so you don't have to log in every time. This cache expires after 7 days.</li>
              <li><strong>Saved image</strong> — the last image you edited is stored temporarily so it persists if you close and reopen the popup. You can clear it at any time by clicking "New Image".</li>
              <li><strong>Picker preference</strong> — a checkbox choice ("don't show again") for the image picker modal. This is the only preference stored.</li>
            </ul>
            <p>The extension requests two permissions:</p>
            <ul>
              <li><strong>activeTab</strong> — grants temporary access to the currently open page, but only when you click the extension button and use the "Pick from Page" feature. The access ends when you close the popup.</li>
              <li><strong>scripting</strong> — used to inject the image picker overlay into the page so you can click any image to import it into the editor. No page content is read or modified beyond the image you select.</li>
            </ul>
            <p>When you optionally log in within the Chrome extension to unlock a purchased premium license, only your license credentials are verified remotely—never your photos. If you use the free web editor or extension without signing in, no personal account data is transmitted.</p>

            <h2>Local-first image processing</h2>
            <p>
              Change Image Shape is a local-first web application. Every photo you edit or export is processed
              entirely inside your browser using the HTML5 Canvas API and WebAssembly. We never see, store, or
              transmit your images—there is no image-upload server, no media database, and no remote file storage.
            </p>

            <h2>What we collect</h2>
            <p>The application itself does not collect any personal data. However, the following data may be collected automatically by third-party services we use:</p>
            <ul>
              <li><strong>IP address and browser user agent</strong> — collected by Google Analytics (GA4) and Google AdSense for aggregate analytics and ad delivery</li>
              <li><strong>Page views, session duration, and interaction events</strong> — collected by Google Analytics</li>
              <li><strong>Advertising identifiers and cookie data</strong> — collected by Google AdSense for serving personalized ads</li>
            </ul>
            <p>No images, files, or personal identifiers beyond standard web analytics are collected.</p>

            <h2>Legal basis for processing (GDPR)</h2>
            <p>If you are located in the European Economic Area (EEA), the United Kingdom, or Switzerland, we process your personal data under the following lawful bases:</p>
            <ul>
              <li><strong>Consent</strong> — for non-essential cookies, analytics, and personalized advertising. You may withdraw consent at any time via your browser settings or our cookie preference center.</li>
              <li><strong>Legitimate interests</strong> — for basic analytics to understand aggregate site usage and improve the service.</li>
            </ul>

            <h2>Cookies and tracking technologies</h2>
            <p>We use cookies and similar technologies for analytics and advertising. Cookies are small text files stored on your device. You can control cookies through your browser settings or our cookie consent banner.</p>
            <h3>Cookie categories</h3>
            <ul>
              <li><strong>Strictly necessary</strong> — None. The application does not require cookies to function.</li>
              <li><strong>Analytics</strong> — Google Analytics (GA4) uses cookies (_ga, _gid, _gat) to distinguish users and throttle request rates. Data is anonymized and retained for 14 months.</li>
              <li><strong>Advertising / Marketing</strong> — Google AdSense uses cookies (IDE, test_cookie, NID) to serve personalized ads based on your browsing history and to measure ad performance.</li>
            </ul>
            <p>Your theme preference (light/dark) is stored in your browser's localStorage and never transmitted to any server.</p>

            <h2>Google AdSense</h2>
            <p>We use Google AdSense to serve ads on this site. Google AdSense uses cookies to serve ads based on a user's prior visits to this website or other websites.</p>
            <ul>
              <li>Google's use of advertising cookies enables it and its partners to serve ads to your users based on their visit to your sites and/or other sites on the Internet.</li>
              <li>Users may opt out of personalized advertising by visiting <a href="https://myadcenter.google.com/" target="_blank" rel="noopener">Google Ad Settings (My Ad Center)</a>.</li>
              <li>Users may also opt out of third-party vendors' use of cookies for personalized advertising by visiting <a href="https://www.aboutads.info" target="_blank" rel="noopener">www.aboutads.info</a>.</li>
            </ul>
            <p>Ad technology providers that may receive data include Google, its ad partners, and third-party ad networks listed in Google's <a href="https://support.google.com/adsense/answer/9012903" target="_blank" rel="noopener">Ad Technology Providers</a> list.</p>

            <h2>Third-party services</h2>
            <p><strong>Google Fonts</strong> — Font files are loaded from Google's servers. Your browser may connect to fonts.googleapis.com and fonts.gstatic.com to fetch font files. Google's privacy policy applies to those requests.</p>
            <p><strong>Google Analytics</strong> — We use Google Analytics (GA4) to understand aggregate usage patterns such as page views and session counts. This data is anonymized. You can opt out using the <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener">Google Analytics Opt-out Browser Add-on</a>.</p>
            <p><strong>Google AdSense</strong> — Serves contextual and personalized ads. See the AdSense section above for details.</p>
            <p><strong>Cloudflare Email Service</strong> — Used exclusively when you submit the <a href="/contact/">contact form</a> to deliver your inquiry.</p>
            <p><strong>Cloudflare Pages &amp; Analytics</strong> — Serves the static site and may record anonymized edge delivery and performance metrics.</p>

            <h2>International data transfers</h2>
            <p>If you are located in the EEA, UK, or Switzerland, your data may be transferred to and processed in the United States. Google relies on Standard Contractual Clauses (SCCs) and the EU-US Data Privacy Framework as transfer safeguards. For more information, see <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Google's Privacy Policy</a>.</p>

            <h2>Data retention</h2>
            <p><strong>Images and files</strong> — Images exist only in your browser's memory while the page is open. Refreshing or closing the page removes all loaded images. No copies are stored on any server.</p>
            <p><strong>Analytics data</strong> — Google Analytics data is retained for 14 months, after which it is automatically deleted.</p>
            <p><strong>Ad serving logs</strong> — Google AdSense retains impression and click data in accordance with Google's data retention policies.</p>

            <h2>Your rights</h2>
            <p>Depending on your location, you may have the following rights regarding your personal data:</p>
            <ul>
              <li><strong>Right to access</strong> — request a copy of the data we hold about you</li>
              <li><strong>Right to rectification</strong> — correct inaccurate data</li>
              <li><strong>Right to erasure</strong> — request deletion of your data ("right to be forgotten")</li>
              <li><strong>Right to restrict processing</strong> — limit how we use your data</li>
              <li><strong>Right to data portability</strong> — receive your data in a machine-readable format</li>
              <li><strong>Right to object</strong> — object to processing based on legitimate interests (including analytics)</li>
              <li><strong>Right to withdraw consent</strong> — withdraw consent at any time without affecting the lawfulness of prior processing</li>
              <li><strong>Right to opt out of sale/sharing (CCPA)</strong> — California residents may opt out of the sharing of personal information for cross-context behavioral advertising</li>
            </ul>
            <p>To exercise any of these rights, contact us through our <a href="/contact/">contact form</a> or email <a href="mailto:support@changeimageshape.com">support@changeimageshape.com</a>. We will respond within 30 days (GDPR) or 45 days (CCPA). You also have the right to lodge a complaint with your local data protection authority.</p>

            <h2>Do Not Sell or Share My Personal Information (CCPA)</h2>
            <p>California residents: We do not sell your personal information in exchange for money. However, we may share your data with advertising partners (Google AdSense) for cross-context behavioral advertising. To opt out, you can:</p>
            <ul>
              <li>Enable the Global Privacy Control (GPC) signal in your browser</li>
              <li>Adjust your ad personalization settings at <a href="https://myadcenter.google.com/" target="_blank" rel="noopener">Google Ad Settings (My Ad Center)</a></li>
              <li>Contact us through our <a href="/contact/">contact form</a> or email <a href="mailto:support@changeimageshape.com">support@changeimageshape.com</a> with the subject "CCPA Opt-Out"</li>
            </ul>

            <h2>Security measures</h2>
            <p>All image processing occurs client-side in your browser. The site is served over HTTPS (TLS 1.3). No photos or edited image files are stored on any server. Analytics, contact submissions, and advertising requests are transmitted over encrypted HTTPS connections.</p>

            <h2>Children's privacy</h2>
            <p>Our service is not directed at children under 13. We do not knowingly collect any information from children. If you believe a child has used this service, please contact us.</p>

            <h2>Changes to this policy</h2>
            <p>This policy may be updated occasionally. The "Last updated" date at the top reflects the most recent revision. Continued use after changes constitutes acceptance of the updated policy.</p>

            <h2>Contact</h2>
            <p>If you have questions about this policy, wish to exercise your rights, or have a privacy concern, please reach out through our <a href="/contact/">contact form</a> or email <a href="mailto:support@changeimageshape.com">support@changeimageshape.com</a>.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
