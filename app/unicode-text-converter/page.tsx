import Image from "next/image";
import Link from "next/link";
import { Layout } from "@/components/Layout";
import { StructuredData } from "@/components/StructuredData";
import { FaqAccordion } from "@/components/FaqAccordion";
import { UnicodeConverterWorkbench } from "@/components/tools/UnicodeConverterClient";

const unicodeConverterImage = { src: "/images/unicode-text-converter.webp" };

const ACCENT = "#00a884";

const faqs = [
  { q: "Is it completely free?", a: "Yes, the Unicode Text Converter is 100% free to use with no limits or registration." },
  { q: "Will the converted text work everywhere?", a: "Most modern social media platforms support Unicode characters, so the converted text works correctly on Instagram, Facebook, Twitter/X, WhatsApp, Discord, and YouTube." },
  { q: "Do I have to install any fonts?", a: "No. The converted text uses Unicode characters rather than custom fonts, so no additional font installation is needed on any device." },
  { q: "Can I use it on mobile?", a: "Yes. The tool is fully responsive and works perfectly on smartphones and tablets." },
  { q: "How is Unicode text different from regular fonts?", a: "Unicode text uses special characters from the Unicode standard rather than changing the visual font. This means the stylized text can be copied and pasted anywhere without the recipient needing a specific font installed." },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(f => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const appSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Unicode Text Converter",
  url: "https://invisiblecharacters.io/unicode-text-converter",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  description:
    "Convert standard text into Bold, Italic, Script, Fraktur, Double-Struck, Small Caps, and fancy Unicode styles.",
};

export default function UnicodeConverter() {
  const heroLeft = (
    <div className="space-y-3 sm:space-y-5 text-left">
      <div
        className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 py-1 sm:px-4 sm:py-1.5 rounded-full text-[11px] sm:text-sm font-medium border leading-tight max-w-full"
        style={{ backgroundColor: `${ACCENT}15`, color: ACCENT, borderColor: `${ACCENT}30` }}
      >
        <span>✦ Unicode Text Converter</span>
      </div>
      <h1 className="text-[1.65rem] sm:text-4xl md:text-5xl lg:text-6xl font-display font-semibold tracking-tight leading-[1.2] sm:leading-tight">
        Unicode Text{" "}
        <span style={{ color: ACCENT }}>Converter</span> Copy & Paste
      </h1>
      <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed">
        Convert normal text into stylish Unicode fonts instantly. Perfect for social media bios,
        YouTube titles, gaming names, and more — no font installation needed.
      </p>
      <p className="text-xs sm:text-base text-muted-foreground">
        Over{" "}
        <span className="font-semibold" style={{ color: ACCENT }}>1,400,000</span>{" "}
        texts converted across{" "}
        <span className="font-semibold" style={{ color: ACCENT }}>25 font styles</span>.
      </p>
    </div>
  );

  return (
    <Layout>
      <StructuredData schema={faqSchema} />
      <StructuredData schema={appSchema} />
      <div className="space-y-4">
        <UnicodeConverterWorkbench heroLeft={heroLeft} />

        {/* What is Unicode Converter */}
        <div className="max-w-4xl mx-auto border-t border-border pt-10 space-y-4">
          <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold">What is a Unicode Text Converter?</h2>
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              This Unicode Text Converter is a simple and smart online tool that converts normal text into various stylish Unicode fonts. With its help, you can make your social media bio, YouTube title, or gaming name unique. You can also combine it with other tools like{" "}
              <Link href="/upside-down-text" className="text-primary hover:underline font-medium">
                Upside Down Text
              </Link>
              ,{" "}
              <Link href="/reverse-text" className="text-primary hover:underline font-medium">
                Reverse Text
              </Link>{" "}
              or{" "}
              <Link href="/text-spacer" className="text-primary hover:underline font-medium">
                TextSpacer
              </Link>{" "}
              to create more creative and unique results.
            </p>
            <p>
              It uses different Unicode characters from the Unicode standard, so the converted text can be copied and pasted
              anywhere — no additional font installation is required, and it is supported on social media natively.
            </p>
            <ul className="space-y-2 pl-1">
              {["Copy-paste is possible on any platform.", "Native support on social media.", "No additional font installation required."].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span
                    className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full text-white text-xs font-semibold flex items-center justify-center"
                    style={{ backgroundColor: ACCENT }}
                  >✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Salient Features */}
        <div className="max-w-4xl mx-auto border-t border-border pt-10 space-y-6">
          <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold">Salient Features of This Tool</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {[
              {
                title: "Simple and Clean Design",
                desc: "A modern, professional look with a clean interface that provides a comfortable user experience.",
                bg: "var(--soft-blue-bg)",
                border: "var(--soft-blue-border)",
              },
              {
                title: "Instant Text Conversion",
                desc: "Type text in the input box and different styles are generated immediately — no button needed.",
                bg: "var(--soft-blue-bg)",
                border: "var(--soft-blue-border)",
              },
              {
                title: "Multiple Style Tabs",
                desc: "Stylish, Fancy, Case, and Encode tabs give you dozens of ways to transform your text.",
                bg: "var(--soft-blue-bg)",
                border: "var(--soft-blue-border)",
              },
              {
                title: "Copy All Styles Button",
                desc: "Copy all style variations with a single click — saves time and improves user experience.",
                bg: "var(--soft-blue-bg)",
                border: "var(--soft-blue-border)",
              },
              {
                title: "Case and Encode Options",
                desc: "Convert to Uppercase, Lowercase, Title Case, or encode to HTML Entities, Unicode Escape, and Base64.",
                bg: "var(--soft-blue-bg)",
                border: "var(--soft-blue-border)",
              },
              {
                title: "Character Counter",
                desc: "A live character count is displayed below the input box, helpful for social media character limits.",
                bg: "var(--soft-blue-bg)",
                border: "var(--soft-blue-border)",
              },
            ].map((item) => (
              <div key={item.title} className="rounded-xl border p-5 space-y-1 transition-shadow duration-300 hover:shadow-sm" style={{ backgroundColor: item.bg, borderColor: item.border }}>
                <h3 className="text-base font-semibold text-foreground">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* How to Use */}
        <div className="max-w-4xl mx-auto border-t border-border pt-10 space-y-6">
          <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold">How to Use Unicode Text Converter</h2>
          <p className="text-muted-foreground leading-relaxed">This tool is extremely easy to use:</p>
          <div className="space-y-5">
            {[
              { n: 1, title: "Type Your Text", desc: "Enter or paste your text into the input box at the top of the tool." },
              { n: 2, title: "See Instant Results", desc: "Different styles will automatically appear in the tabs below as you type. Switch between Stylish, Fancy, Case, and Encode tabs to explore all options." },
              { n: 3, title: "Click Copy", desc: "Click the Copy button next to the style you want to use." },
              { n: 4, title: "Paste Anywhere", desc: "Paste the copied text on Facebook, Instagram, Twitter/X, YouTube, WhatsApp or any platform. It will display in the stylized Unicode format without needing a font." },
            ].map((step) => (
              <div key={step.n} className="flex gap-4">
                <div
                  className="flex-shrink-0 w-9 h-9 rounded-full text-white flex items-center justify-center font-semibold"
                  style={{ backgroundColor: ACCENT }}
                >
                  {step.n}
                </div>
                <div className="pt-1 space-y-1">
                  <h3 className="text-base font-semibold text-foreground">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Unicode Converter Image Section */}
        <div className="max-w-4xl mx-auto border-t border-border pt-10 pb-8">
          <Image
            src={unicodeConverterImage.src}
            alt="Unicode Text Converter - Code Text Converter"
            width={2048}
            height={1120}
            className="w-full h-auto rounded-2xl shadow-lg border border-border"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Styles Explained */}
        <div className="max-w-4xl mx-auto border-t border-border pt-10 space-y-4">
          <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold">Stylish Tab — Available Styles</h2>
          <p className="text-muted-foreground leading-relaxed">
            The Stylish tab contains the most popular Unicode math font styles. Here is a preview of each:
          </p>
          <div className="overflow-x-auto rounded-xl border border-border">
            <table className="w-full text-sm">
              <thead style={{ backgroundColor: ACCENT }}>
                <tr>
                  <th className="px-4 py-3 text-left text-white font-semibold">Style</th>
                  <th className="px-4 py-3 text-left text-white font-semibold">Preview (Hello)</th>
                  <th className="px-4 py-3 text-left text-white font-semibold">Best For</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { style: "Bold", preview: "𝐇𝐞𝐥𝐥𝐨", best: "Headings, emphasis" },
                  { style: "Italic", preview: "𝐻𝑒𝑙𝑙𝑜", best: "Elegant bios, quotes" },
                  { style: "Bold Italic", preview: "𝑯𝒆𝒍𝒍𝒐", best: "Strong, stylish emphasis" },
                  { style: "Script", preview: "𝒽𝑒𝓁𝓁𝑜", best: "Creative, artistic text" },
                  { style: "Fraktur", preview: "𝔥𝔢𝔩𝔩𝔬", best: "Gothic, vintage feel" },
                  { style: "Monospace", preview: "𝚑𝚎𝚕𝚕𝚘", best: "Code-like, technical text" },
                  { style: "Double Struck", preview: "𝕙𝕖𝕝𝕝𝕠", best: "Math-style, unique bios" },
                  { style: "Small Caps", preview: "ʜᴇʟʟᴏ", best: "Subtle uppercase look" },
                ].map((row, i) => (
                  <tr key={row.style} className={`border-t border-border ${i % 2 === 0 ? "bg-white" : "bg-gray-50/50"}`}>
                    <td className="px-4 py-3 font-medium text-foreground">{row.style}</td>
                    <td className="px-4 py-3 text-foreground font-medium" style={{ fontSize: "1rem" }}>{row.preview}</td>
                    <td className="px-4 py-3 text-muted-foreground">{row.best}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Who Is This For */}
        <div className="max-w-4xl mx-auto border-t border-border pt-10 space-y-4">
          <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold">Who Is This Tool Useful For?</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {["Social Media Users", "Content Creators", "YouTubers", "Bloggers", "Web Developers", "Gamers", "Digital Marketers", "Students"].map((user) => (
              <div
                key={user}
                className="rounded-lg border px-3 py-2 text-sm font-medium text-center"
                style={{ borderColor: `${ACCENT}30`, color: ACCENT, backgroundColor: `${ACCENT}08` }}
              >
                {user}
              </div>
            ))}
          </div>
        </div>

        {/* Best for Social Media */}
        <div className="max-w-4xl mx-auto border-t border-border pt-10 space-y-4">
          <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold">Best for Social Media</h2>
          <p className="text-muted-foreground leading-relaxed">
            Unicode styled text is not a normal font — it uses special Unicode characters, so it is universally compatible:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { platform: "Instagram Bio", desc: "Works in Instagram Bio and profile name." },
              { platform: "Facebook Posts", desc: "Appears correctly in Facebook posts and comments." },
              { platform: "YouTube Titles", desc: "Can be used in YouTube video titles and descriptions." },
              { platform: "WhatsApp Status", desc: "Also supported in WhatsApp Status and messages." },
            ].map((item) => (
              <div key={item.platform} className="flex items-start gap-3 p-4 rounded-xl border border-border bg-white">
                <span
                  className="flex-shrink-0 w-5 h-5 rounded-full text-white text-xs font-semibold flex items-center justify-center mt-0.5"
                  style={{ backgroundColor: ACCENT }}
                >✓</span>
                <div>
                  <p className="font-semibold text-sm text-foreground">{item.platform}</p>
                  <p className="text-xs text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Why Choose */}
        <div className="max-w-4xl mx-auto border-t border-border pt-10 space-y-4">
          <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold">Why Choose Our Unicode Converter?</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {["Fast, instant results with no page reload", "Clean and easy-to-use interface", "One-click copy for each style", "Multiple style options across 4 tabs", "Mobile and desktop friendly", "Completely free — no registration needed"].map((f, i) => (
              <li key={i} className="flex items-start gap-3">
                <span
                  className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full text-white text-xs font-semibold flex items-center justify-center"
                  style={{ backgroundColor: ACCENT }}
                >✓</span>
                <span className="text-sm text-muted-foreground leading-relaxed">{f}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* FAQ */}
        <div className="max-w-4xl mx-auto border-t border-border pt-10 space-y-4">
          <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold">Frequently Asked Questions</h2>
          <FaqAccordion items={faqs} testIdPrefix="faq-toggle-uc" />
        </div>

        {/* Final Words */}
        <div className="max-w-4xl mx-auto border-t border-border pt-10 pb-12 space-y-4">
          <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold">Final Words</h2>
          <p className="text-muted-foreground leading-relaxed">
            If you want to make your text look special, this Unicode Text Converter is the perfect solution for you. Just type your text and get stylish results — in a matter of seconds. Whether you are crafting a social media bio, designing a <Link href="/free-fire-text" className="text-primary hover:text-primary/80 transition-colors">
              gaming username
            </Link>, or experimenting with different text styles, this tool has everything you need. For even more flexibility, you can combine stylish Unicode text with <Link href="/" className="text-primary hover:text-primary/80 transition-colors">
              invisible blank space
            </Link> or <Link href="/upside-down-text" className="text-primary hover:text-primary/80 transition-colors">
              upside down text
            </Link> to create cleaner layouts, unique spacing, or playful rotated captions. Try it now and make your words truly stand out.
          </p>
        </div>
      </div>
    </Layout>
  );
}
