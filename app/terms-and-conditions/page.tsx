import { Layout } from "@/components/Layout";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import LastUpdated from "@/components/LastUpdated";

const ACCENT = "#00a884";

export default function Terms() {
  return (
    <Layout>
      <div className="max-w-5xl mx-auto py-6 sm:py-12 px-0 sm:px-4">
        <div className="mb-5 sm:mb-8 space-y-2">
          <h1 className="text-[1.65rem] md:text-5xl font-display font-semibold">Terms and Conditions</h1>
          <LastUpdated page="terms-and-conditions" className="text-muted-foreground" />
        </div>

        <Card className="glass-card w-full overflow-hidden" style={{ borderTop: `4px solid ${ACCENT}` }}>
          <CardContent className="p-4 sm:p-6 md:p-10">
            <div className="prose prose-slate max-w-none prose-headings:font-display prose-headings:font-semibold prose-p:my-2.5 prose-p:leading-relaxed prose-ul:my-2.5 prose-li:my-1 prose-a:text-[#00a884] prose-a:no-underline hover:prose-a:underline">
              <p>
                Welcome to InvisibleCharacters.io (“we”, “our”, or “the Service”). These Terms and Conditions govern your access to and use of our website and all browser-based Unicode and text formatting utilities available on it. By accessing or using the Website, you confirm that you have read, understood, and agree to be bound by these Terms. If you do not agree, please discontinue use of the Website.
              </p>

              <h2 className="text-[1.15rem] sm:text-2xl font-semibold text-slate-900 leading-snug mt-6 sm:mt-8 mb-2.5 sm:mb-4">1. Eligibility</h2>
              <p>
                You must be at least 13 years of age (or the minimum legal age required in your jurisdiction) to use InvisibleCharacters.io. If you are under 18, you confirm that you are using the Website with the permission of a parent or legal guardian.
              </p>

              <h2 className="text-[1.15rem] sm:text-2xl font-semibold text-slate-900 leading-snug mt-6 sm:mt-8 mb-2.5 sm:mb-4">2. Service Description</h2>
              <p>
                InvisibleCharacters.io provides free online utilities for generating invisible Unicode characters, spacing text, repeating text patterns, transforming Unicode fonts, and flipping or reversing text. All tools are offered for lawful personal, creative, educational, and development use. We reserve the right to update, modify, suspend, or discontinue any tool at any time without prior notice.
              </p>

              <h2 className="text-[1.15rem] sm:text-2xl font-semibold text-slate-900 leading-snug mt-6 sm:mt-8 mb-2.5 sm:mb-4">3. Intellectual Property</h2>
              <p>
                All original site design, source code, documentation, guides, and branding on InvisibleCharacters.io are our property or properly licensed to us, unless otherwise stated. Standard Unicode code points themselves belong to the Unicode Standard. You may not:
              </p>
              <ul>
                <li>Republish, mirror, or redistribute our website content or guides without written permission.</li>
                <li>Resell or commercially package the Website or its tools as your own product.</li>
                <li>Interfere with, overload, or attempt to reverse engineer server endpoints or security controls.</li>
              </ul>

              <h2 className="text-[1.15rem] sm:text-2xl font-semibold text-slate-900 leading-snug mt-6 sm:mt-8 mb-2.5 sm:mb-4">4. Acceptable Use &amp; Anti-Spam Policy</h2>
              <p>
                You agree to use InvisibleCharacters.io responsibly and in compliance with all applicable laws and the rules of any third-party platform where you paste generated output. In particular, you agree not to use our tools—including the Invisible Text Generator or 100K Text Repeater—for:
              </p>
              <ul>
                <li>Spamming, flooding chats, harassment, or automated messaging abuse.</li>
                <li>Bypassing platform safety filters, impersonation, phishing, or deceptive practices.</li>
                <li>Transmitting malware, malicious payloads, or attempting unauthorized server access.</li>
                <li>Automated scraping, denial-of-service requests, or excessive traffic against our endpoints.</li>
              </ul>
              <p>We reserve the right to restrict or block access in the event of misuse.</p>

              <h2 className="text-[1.15rem] sm:text-2xl font-semibold text-slate-900 leading-snug mt-6 sm:mt-8 mb-2.5 sm:mb-4">5. User Submissions &amp; Feedback</h2>
              <p>
                If you submit suggestions, bug reports, or feedback through our <Link href="/contact">Contact Page</Link>, you grant us a non-exclusive, worldwide, royalty-free right to use that feedback to improve the Service without obligation to you. You confirm that any submission you send is lawful and does not infringe third-party rights.
              </p>

              <h2 className="text-[1.15rem] sm:text-2xl font-semibold text-slate-900 leading-snug mt-6 sm:mt-8 mb-2.5 sm:mb-4">6. Third-Party Links &amp; Platforms</h2>
              <p>
                Our Website references third-party apps and external resources for compatibility guidance only. We are not affiliated with those platforms, do not control their policies or character filters, and accept no responsibility for third-party sites or services.
              </p>

              <h2 className="text-[1.15rem] sm:text-2xl font-semibold text-slate-900 leading-snug mt-6 sm:mt-8 mb-2.5 sm:mb-4">7. Disclaimer of Warranties</h2>
              <p>
                The Service is provided on an &ldquo;as-is&rdquo; and &ldquo;as-available&rdquo; basis without warranties of any kind, whether express or implied. We do not guarantee uninterrupted uptime or that every generated Unicode character, invisible space, or styled font will render identically across all third-party apps, games, and operating systems.
              </p>

              <h2 className="text-[1.15rem] sm:text-2xl font-semibold text-slate-900 leading-snug mt-6 sm:mt-8 mb-2.5 sm:mb-4">8. Limitation of Liability</h2>
              <p>
                To the maximum extent permitted by applicable law, InvisibleCharacters.io and its operators shall not be liable for any indirect, incidental, consequential, or special damages, including data loss, account restrictions on third-party platforms, or business interruption arising from your use of the Service. Where liability cannot be excluded by law, our aggregate liability shall not exceed $100 USD.
              </p>

              <h2 className="text-[1.15rem] sm:text-2xl font-semibold text-slate-900 leading-snug mt-6 sm:mt-8 mb-2.5 sm:mb-4">9. Termination</h2>
              <p>
                We reserve the right to suspend or terminate access to the Website at our discretion, without prior notice, if we believe a user has violated these Terms or engaged in abusive or unlawful behavior. Upon termination, your right to use the Service ceases immediately.
              </p>

              <h2 className="text-[1.15rem] sm:text-2xl font-semibold text-slate-900 leading-snug mt-6 sm:mt-8 mb-2.5 sm:mb-4">10. Privacy</h2>
              <p>
                Your use of the Website is also governed by our <Link href="/privacy-policy">Privacy Policy</Link> and <Link href="/disclaimer">Disclaimer</Link>, which explain how we handle privacy and tool compatibility limitations.
              </p>

              <h2 className="text-[1.15rem] sm:text-2xl font-semibold text-slate-900 leading-snug mt-6 sm:mt-8 mb-2.5 sm:mb-4">11. Governing Law</h2>
              <p>
                These Terms shall be governed by and construed in accordance with applicable law without regard to conflict-of-law principles. Users accessing the Service from outside any single jurisdiction remain responsible for complying with their local laws.
              </p>

              <h2 className="text-[1.15rem] sm:text-2xl font-semibold text-slate-900 leading-snug mt-6 sm:mt-8 mb-2.5 sm:mb-4">12. Changes to Terms</h2>
              <p>
                We may revise these Terms at any time by updating this page and its &ldquo;Last Updated&rdquo; date. Continued use of the Website after revisions take effect constitutes acceptance of the updated Terms.
              </p>

              <h2 className="text-[1.15rem] sm:text-2xl font-semibold text-slate-900 leading-snug mt-6 sm:mt-8 mb-2.5 sm:mb-4">13. Contact</h2>
              <p>If you have any questions about these Terms and Conditions, please contact us:</p>
              <div className="not-prose space-y-3 mt-4 p-3.5 sm:p-4 rounded-xl border bg-secondary/10 text-sm sm:text-base">
                <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
                  <span className="font-semibold">Email:</span>
                  <a
                    href="mailto:support@invisiblecharacters.io"
                    className="font-medium underline break-all hover:opacity-80"
                    style={{ color: ACCENT }}
                  >
                    support@invisiblecharacters.io
                  </a>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
                  <span className="font-semibold">Website:</span>
                  <Link
                    href="/"
                    className="font-medium underline break-all hover:opacity-80"
                    style={{ color: ACCENT }}
                  >
                    https://invisiblecharacters.io/
                  </Link>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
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
