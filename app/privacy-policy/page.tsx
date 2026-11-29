import { Layout } from "@/components/Layout";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import LastUpdated from "@/components/LastUpdated";

const ACCENT = "#00a884";

export default function Privacy() {
  return (
    <Layout>
      <div className="max-w-4xl mx-auto py-6 sm:py-12 px-0 sm:px-4">
        <div className="mb-5 sm:mb-8 space-y-2">
          <h1 className="text-[1.65rem] md:text-5xl font-display font-semibold">Privacy Policy</h1>
          <LastUpdated page="privacy-policy" className="text-muted-foreground" />
        </div>

        <Card className="glass-card w-full overflow-hidden" style={{ borderTop: `4px solid ${ACCENT}` }}>
          <CardContent className="p-4 sm:p-6 md:p-10">
            <div className="prose prose-slate max-w-none prose-headings:font-display prose-headings:font-semibold prose-p:my-2.5 prose-p:leading-relaxed prose-ul:my-2.5 prose-li:my-1 prose-a:text-[#00a884] prose-a:no-underline hover:prose-a:underline">
              <p>
                Welcome to InvisibleCharacters.io (“Website”, “we”, “our”, or “us”). Your privacy matters to us. This Privacy Policy explains how InvisibleCharacters.io handles information when you use our invisible text generator and Unicode formatting tools.
              </p>
              <p>
                By accessing or using our Website, you agree to the practices described in this policy.
              </p>

              <h2 className="text-[1.15rem] sm:text-2xl font-semibold text-slate-900 leading-snug mt-6 sm:mt-8 mb-2.5 sm:mb-4">1. Client-Side Tool Processing (Zero Text Logging)</h2>
              <p>
                All text utilities on InvisibleCharacters.io—including the Invisible Text Generator, Free Fire Name Spacer, Unicode Font Converter, Text Spacer, 100K Text Repeater, Reverse Text, Upside Down Text, and Mirror Text tools—run directly inside your web browser using JavaScript.
              </p>
              <ul>
                <li>We do <strong>not</strong> log, store, or inspect the text you paste, format, or copy in our tools.</li>
                <li>No user account or registration is required to use any tool on the Website.</li>
              </ul>

              <h2 className="text-[1.15rem] sm:text-2xl font-semibold text-slate-900 leading-snug mt-6 sm:mt-8 mb-2.5 sm:mb-4">2. Information We May Collect</h2>
              <h3 className="text-base sm:text-xl font-semibold text-slate-800 leading-snug mt-4 sm:mt-6 mb-2">A. Information You Voluntarily Provide</h3>
              <p>
                We collect personal contact details only when you voluntarily submit them—for example, when contacting our support team:
              </p>
              <ul>
                <li>Name and email address submitted through our <Link href="/contact">Contact Form</Link></li>
                <li>The contents of your support inquiry or feedback message</li>
              </ul>

              <h3 className="text-base sm:text-xl font-semibold text-slate-800 leading-snug mt-4 sm:mt-6 mb-2">B. Automatically Collected Technical Data</h3>
              <p>
                Like standard web servers, our hosting infrastructure may process basic technical connection metadata strictly for delivery, uptime monitoring, and security protection, including:
              </p>
              <div className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1.5 my-3 text-[15px] sm:text-base text-slate-700 leading-relaxed">
                <ul className="list-disc pl-5 space-y-1.5 marker:text-slate-400">
                  <li>IP address (temporary request logs)</li>
                  <li>Browser type and version</li>
                  <li>Device type</li>
                  <li>Operating system</li>
                </ul>
                <ul className="list-disc pl-5 space-y-1.5 marker:text-slate-400">
                  <li>Pages requested</li>
                  <li>Date and time of request</li>
                  <li>HTTP status codes</li>
                  <li>Referring URLs</li>
                </ul>
              </div>

              <h2 className="text-[1.15rem] sm:text-2xl font-semibold text-slate-900 leading-snug mt-6 sm:mt-8 mb-2.5 sm:mb-4">3. Browser Storage and Cookies</h2>
              <p>
                InvisibleCharacters.io does not require user accounts or third-party behavioral advertising cookies. Our Website may use strictly necessary technical storage (such as browser session/local storage or essential cookies) solely to support core functionality, security, and responsive performance.
              </p>
              <p>
                You can clear or block cookies and browser storage at any time through your browser settings without losing access to our client-side text tools.
              </p>

              <h2 className="text-[1.15rem] sm:text-2xl font-semibold text-slate-900 leading-snug mt-6 sm:mt-8 mb-2.5 sm:mb-4">4. How We Use Information</h2>
              <p>We use limited collected information strictly to:</p>
              <ul>
                <li>Operate, deliver, and maintain the Website reliably</li>
                <li>Respond to support inquiries, bug reports, and legal notices</li>
                <li>Protect against abuse, automated scraping, or security threats</li>
                <li>Comply with applicable legal obligations</li>
              </ul>
              <p>We never sell, rent, or trade your personal information to third parties.</p>

              <h2 className="text-[1.15rem] sm:text-2xl font-semibold text-slate-900 leading-snug mt-6 sm:mt-8 mb-2.5 sm:mb-4">5. Data Sharing</h2>
              <p>We may share limited data only in the following narrow situations:</p>
              <div className="space-y-4">
                <div>
                  <strong className="text-foreground">Infrastructure &amp; Hosting Providers</strong>
                  <p className="mt-1">Trusted hosting and security vendors required solely to serve web pages and protect against downtime or abuse.</p>
                </div>
                <div>
                  <strong className="text-foreground">Legal Requirements</strong>
                  <p className="mt-1">When required by valid law, court order, or governmental authority.</p>
                </div>
                <div>
                  <strong className="text-foreground">Business Transfers</strong>
                  <p className="mt-1">If InvisibleCharacters.io undergoes a merger, acquisition, or transfer of assets, relevant operational records may transfer under equivalent privacy safeguards.</p>
                </div>
              </div>

              <h2 className="text-[1.15rem] sm:text-2xl font-semibold text-slate-900 leading-snug mt-6 sm:mt-8 mb-2.5 sm:mb-4">6. Data Retention</h2>
              <p>
                Because tool inputs are processed locally in your browser, we do not retain tool text history on our servers. Support messages sent via email or our contact form are retained only as long as reasonably necessary to resolve your inquiry or meet legal obligations, after which they are deleted. Standard server security logs are rotated automatically.
              </p>

              <h2 className="text-[1.15rem] sm:text-2xl font-semibold text-slate-900 leading-snug mt-6 sm:mt-8 mb-2.5 sm:mb-4">7. Your Privacy Rights (GDPR &amp; CCPA)</h2>
              <p>Depending on your location (including the EEA, UK, or California), you may have the right to:</p>
              <ul>
                <li>Request access to any personal information we hold about you (such as support emails)</li>
                <li>Request correction of inaccurate personal information</li>
                <li>Request deletion of your contact inquiries or personal data</li>
                <li>Object to or restrict certain processing, or withdraw consent</li>
                <li>Be free from discrimination for exercising your privacy rights</li>
              </ul>
              <p>To exercise any of these rights, email us at <a href="mailto:support@invisiblecharacters.io">support@invisiblecharacters.io</a>.</p>

              <h2 className="text-[1.15rem] sm:text-2xl font-semibold text-slate-900 leading-snug mt-6 sm:mt-8 mb-2.5 sm:mb-4">8. Children’s Privacy</h2>
              <p>
                InvisibleCharacters.io is not directed at children under 13 years of age, and we do not knowingly collect personal information from children under 13. If you believe a child has submitted personal information via our contact page, please notify us at{" "}
                <a href="mailto:support@invisiblecharacters.io">support@invisiblecharacters.io</a> and we will promptly delete it.
              </p>

              <h2 className="text-[1.15rem] sm:text-2xl font-semibold text-slate-900 leading-snug mt-6 sm:mt-8 mb-2.5 sm:mb-4">9. Third-Party Links</h2>
              <p>
                Our Website may reference or link to external websites or platforms. We are not responsible for the privacy practices or content of third-party services. Please review their respective privacy policies separately.
              </p>

              <h2 className="text-[1.15rem] sm:text-2xl font-semibold text-slate-900 leading-snug mt-6 sm:mt-8 mb-2.5 sm:mb-4">10. Data Security</h2>
              <p>
                We apply reasonable technical and administrative safeguards (including HTTPS encryption in transit) to protect our infrastructure and contact communications. However, no internet transmission or storage method can be guaranteed 100% secure.
              </p>

              <h2 className="text-[1.15rem] sm:text-2xl font-semibold text-slate-900 leading-snug mt-6 sm:mt-8 mb-2.5 sm:mb-4">11. Changes to This Privacy Policy</h2>
              <p>
                We may update this Privacy Policy periodically. When we make updates, we revise the “Last Updated” date shown at the top of this page. Continued use of the Website after changes are posted indicates acceptance of the updated policy.
              </p>

              <h2 className="text-[1.15rem] sm:text-2xl font-semibold text-slate-900 leading-snug mt-6 sm:mt-8 mb-2.5 sm:mb-4">12. Contact Us</h2>
              <p>If you have questions or requests regarding this Privacy Policy, please reach us at:</p>
              <div className="not-prose space-y-3 mt-4 p-3.5 sm:p-4 rounded-xl border bg-secondary/10 text-sm sm:text-base">
                <div className="flex flex-col sm:flex-row gap-1 sm:gap-2">
                  <span className="font-semibold">Email:</span>
                  <a
                    href="mailto:support@invisiblecharacters.io"
                    className="font-medium underline break-all hover:opacity-80"
                    style={{ color: ACCENT }}
                  >
                    support@invisiblecharacters.io
                  </a>
                </div>

                <div className="flex flex-col sm:flex-row gap-1 sm:gap-2">
                  <span className="font-semibold">Website:</span>
                  <Link
                    href="/"
                    className="font-medium underline break-all hover:opacity-80"
                    style={{ color: ACCENT }}
                  >
                    https://invisiblecharacters.io/
                  </Link>
                </div>

                <div className="flex flex-col sm:flex-row gap-1 sm:gap-2">
                  <span className="font-semibold">Contact Page:</span>
                  <Link
                    href="/contact"
                    className="font-medium underline break-all hover:opacity-80"
                    style={{ color: ACCENT }}
                  >
                    https://invisiblecharacters.io/contact/
                  </Link>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
