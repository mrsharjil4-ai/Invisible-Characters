import Image from "next/image";
import Link from "next/link";
import { Layout } from "@/components/Layout";
import { StructuredData } from "@/components/StructuredData";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ReverseTextCard } from "@/components/tools/ReverseTextClient";
import { ArrowLeftRight } from "lucide-react";

const reverseTextImage = { src: "/images/reverse-text.webp" };

const ACCENT = "#00a884";

const faqs = [
  { q: "Is this Reverse Text Generator free?", a: "Yes, it is completely free to use with no hidden limits or charges." },
  { q: "Is my text stored anywhere?", a: "No. All processing happens directly in your browser. Your text is never sent to any server." },
  { q: "Can I use it on mobile?", a: "Yes, the tool is fully responsive and works perfectly on smartphones and tablets." },
  { q: "Does it support emojis and special characters?", a: "Yes. The tool supports plain text, numbers, emojis, and special characters." },
  { q: "What is the difference between Reverse Text and Reverse Words?", a: "Reverse Text flips the entire string character by character (e.g. Hello → olleH). Reverse Words keeps each word's letters intact but reverses the word order (e.g. Hello world → world Hello)." },
  { q: "How is Reverse Text different from Upside Down Text or Mirror Text?", a: "Reverse Text keeps every letter upright and only flips the reading sequence from end to start. If you want letters rotated 180 degrees vertically, use our Upside Down Text Generator; for horizontal mirror reflection, use the Mirror Text Generator." },
  { q: "Can I paste reversed text into Instagram, WhatsApp, and Discord?", a: "Yes. Because reversed output uses standard Unicode characters in a new sequence, it pastes cleanly into Instagram captions, Discord chats, WhatsApp messages, and gaming bios." },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const appSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Reverse Text Generator",
  url: "https://invisiblecharacters.io/reverse-text",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  description:
    "Online backwards text converter that reverses full sentences, word order, or individual word letters directly in your browser.",
};

const features = [
  "Instant text transformation — results appear immediately",
  "Reverse full sentences character by character",
  "Reverse word order while keeping each word intact",
  "Reverse each word's letters while keeping word order",
  "Live character and word counter",
  "One-click copy to clipboard",
  "Mobile-friendly responsive design",
  "100% free, secure, and no signup required",
];

export default function ReverseText() {
  return (
    <Layout>
      <StructuredData schema={faqSchema} />
      <StructuredData schema={appSchema} />
      <div className="space-y-4">
        {/* Hero + Tool — two-column layout */}
        <div className="py-3 sm:py-6 md:py-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-10 lg:gap-14 items-center">
            {/* Left: Hero Text */}
            <div className="space-y-3 sm:space-y-5 text-left">
              <div
                className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 py-1 sm:px-4 sm:py-1.5 rounded-full text-[11px] sm:text-sm font-medium border leading-tight max-w-full"
                style={{ backgroundColor: `${ACCENT}15`, color: ACCENT, borderColor: `${ACCENT}30` }}
              >
                <ArrowLeftRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
                <span>Online Reverse Text Generator</span>
              </div>
              <h1 className="text-[1.65rem] sm:text-4xl md:text-5xl lg:text-6xl font-display font-semibold tracking-tight leading-[1.2] sm:leading-tight">
                Backwards & Reverse Text{" "}
                <span style={{ color: ACCENT }}>Generator</span>
              </h1>
              <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed">
                Backwards text in one click. Reverse full sentences, flip word order, or reverse each word&apos;s
                letters — instantly, free, and without any signup.
              </p>
              <p className="text-xs sm:text-base text-muted-foreground">
                Over{" "}
                <span className="font-semibold" style={{ color: ACCENT }}>620,000</span>{" "}
                texts reversed with a total of{" "}
                <span className="font-semibold" style={{ color: ACCENT }}>2.1 million</span>{" "}
                characters flipped.
              </p>
            </div>

            {/* Right: Step-based Tool Card */}
            <div>
              <ReverseTextCard />
            </div>
          </div>
        </div>

        {/* How It Works */}
        <div className="max-w-4xl mx-auto border-t border-border pt-10 space-y-4">
          <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold">How the Reverse Text Generator Works</h2>
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              The tool works by rearranging your text based on the option you select. For example:
            </p>
            <div
              className="rounded-xl p-4 border font-mono text-sm"
              style={{ backgroundColor: `${ACCENT}08`, borderColor: `${ACCENT}25` }}
            >
              <p><strong className="text-foreground">Input:</strong> Hello world!</p>
              <p style={{ color: ACCENT }}><strong className="text-foreground">Reverse Text Output:</strong> !dlrow olleH</p>
            </div>
            <p>
              Unlike complicated software, this tool works directly in your browser. There is no signup, no
              download, and no data storage. Everything happens instantly and securely on your device.
            </p>
            <p>
              It supports plain text, numbers, emojis, and special characters — and it is fully compatible with desktop, tablet, and mobile.
              Need letters actually rotated 180 degrees vertically or reflected like glass instead of staying upright? Try our{" "}
              <Link href="/upside-down-text" className="text-primary hover:underline font-medium">
                Upside Down Text Generator
              </Link>{" "}
              or{" "}
              <Link href="/mirror-text-generator" className="text-primary hover:underline font-medium">
                Mirror Text Generator
              </Link>
              .
            </p>
          </div>
        </div>

        {/* How to Use */}
        <div className="max-w-4xl mx-auto border-t border-border pt-10 space-y-6">
          <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold">How to Use Our Reverse Text Generator</h2>
          <p className="text-muted-foreground leading-relaxed">Using the tool is very simple:</p>
          <div className="space-y-6">
            {[
              {
                n: 1,
                title: "Enter Your Text",
                desc: "Paste or type your content in the input box above. The character and word count updates live as you type.",
              },
              {
                n: 2,
                title: "Choose a Reverse Option",
                desc: "You will see four buttons: Reverse Text (character by character), Reverse Words (flip word order), Reverse Each Word (flip letters in each word), and Clear.",
              },
              {
                n: 3,
                title: "Copy the Output",
                desc: 'Click the "Copy to Clipboard" button below the output box to use your reversed text anywhere.',
              },
            ].map((step) => (
              <div key={step.n} className="flex gap-4">
                <div
                  className="flex-shrink-0 w-9 h-9 rounded-full text-white flex items-center justify-center font-semibold"
                  style={{ backgroundColor: ACCENT }}
                >
                  {step.n}
                </div>
                <div className="space-y-1 pt-1">
                  <h3 className="text-base font-semibold text-foreground">{step.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Reverse Options Detail */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
            {[
              { label: "Reverse Text", before: "Hello world", after: "dlrow olleH", color: "bg-teal-50 border-teal-100" },
              { label: "Reverse Words", before: "Hello world", after: "world Hello", color: "bg-blue-50 border-blue-100" },
              { label: "Reverse Each Word", before: "Hello world", after: "olleH dlrow", color: "bg-purple-50 border-purple-100" },
            ].map((ex) => (
              <div key={ex.label} className={`rounded-xl border p-4 space-y-2 ${ex.color}`}>
                <p className="font-semibold text-sm text-foreground">{ex.label}</p>
                <p className="text-xs text-muted-foreground font-mono">Before: {ex.before}</p>
                <p className="text-xs font-mono font-semibold" style={{ color: ACCENT }}>After: {ex.after}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Create Reverse Text Section */}
        <div className="max-w-4xl mx-auto border-t border-border pt-10 pb-8">
          <Image
            src={reverseTextImage.src}
            alt="Create Reverse Text In Different Ways"
            width={1952}
            height={1280}
            className="w-full h-auto rounded-2xl shadow-lg border border-border"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Why People Use It */}
        <div className="max-w-4xl mx-auto border-t border-border pt-10 space-y-5">
          <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold">Why People Use a Reverse Text Generator</h2>
          <p className="text-muted-foreground leading-relaxed">This tool is useful in many creative and technical situations:</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { title: "Social Media Posts", desc: "Reversed text makes captions more eye-catching and unique on Instagram, Facebook, and other platforms.", bg: "var(--soft-blue-bg)", border: "var(--soft-blue-border)" },
              { title: "Gaming Profiles", desc: "Combine reversed text with Free Fire invisible text to create stylish and unique usernames.", bg: "var(--soft-blue-bg)", border: "var(--soft-blue-border)" },
              { title: "Discord and Chat Apps", desc: "Use reversed text to create funny or mysterious messages in chats.", bg: "var(--soft-blue-bg)", border: "var(--soft-blue-border)" },
              { title: "Coding and Programming", desc: "Developers test string manipulation functions and quickly verify reversed outputs.", bg: "var(--soft-blue-bg)", border: "var(--soft-blue-border)" },
            ].map((item) => (
              <div key={item.title} className="rounded-xl p-4 border transition-shadow duration-300 hover:shadow-sm" style={{ backgroundColor: item.bg, borderColor: item.border }}>
                <h3 className="text-base font-semibold text-foreground mb-1">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Key Features */}
        <div className="max-w-4xl mx-auto border-t border-border pt-10 space-y-4">
          <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold">Key Features of This Tool</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {features.map((f, i) => (
              <li key={i} className="flex items-start gap-3">
                <span
                  className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full text-white text-xs font-semibold flex items-center justify-center"
                  style={{ backgroundColor: ACCENT }}
                >
                  ✓
                </span>
                <span className="text-muted-foreground text-sm leading-relaxed">{f}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Reverse Text vs Other Tools */}
        <div className="max-w-4xl mx-auto border-t border-border pt-10 space-y-4">
          <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold">Reverse Text vs Other Text Tools</h2>
          <p className="text-muted-foreground leading-relaxed">
            Many people confuse reverse tools with other text generators. Here is a clear breakdown:
          </p>

          <div className="overflow-x-auto rounded-xl border border-border">
            <table className="w-full text-sm">
              <thead style={{ backgroundColor: ACCENT }}>
                <tr>
                  <th className="px-4 py-3 text-left text-white font-semibold">Tool</th>
                  <th className="px-4 py-3 text-left text-white font-semibold">What It Does</th>
                  <th className="px-4 py-3 text-left text-white font-semibold">Best For</th>
                </tr>
              </thead>

              <tbody>
                <tr className="border-t border-border bg-white">
                  <td className="px-4 py-3 font-medium text-foreground">
                    <Link href="/reverse-text" className="hover:underline" style={{ color: ACCENT }}>
                      Reverse Text Generator
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    Flips your text backwards
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    Creative posts, gaming, coding
                  </td>
                </tr>

                <tr className="border-t border-border bg-gray-50/50">
                  <td className="px-4 py-3 font-medium">
                    <Link href="/unicode-text-converter" className="hover:underline" style={{ color: ACCENT }}>
                      Unicode Text Converter
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    Converts normal text into stylish Unicode fonts (Bold, Italic, Script, Fraktur and more)
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    Social media bios, gaming names, YouTube titles
                  </td>
                </tr>

                <tr className="border-t border-border bg-white">
                  <td className="px-4 py-3 font-medium text-foreground">
                    <Link href="/mirror-text-generator" className="hover:underline" style={{ color: ACCENT }}>
                      Mirror Text Generator
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    Creates horizontally reflected text using mirrored Unicode lookalikes
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    Creative posts, usernames, reflection previews
                  </td>
                </tr>

                <tr className="border-t border-border bg-gray-50/50">
                  <td className="px-4 py-3 font-medium text-foreground">
                    <Link href="/upside-down-text" className="hover:underline" style={{ color: ACCENT }}>
                      Upside Down Text Generator
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    Rotates letters, digits, and punctuation 180° vertically
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    Spoilers, riddles, standout bios, Discord handles
                  </td>
                </tr>

                <tr className="border-t border-border bg-white">
                  <td className="px-4 py-3 font-medium text-foreground">
                    <Link href="/" className="hover:underline" style={{ color: ACCENT }}>
                      Invisible Text Generator
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    Creates blank Unicode characters
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    Blank nicknames, hidden spacing
                  </td>
                </tr>

                <tr className="border-t border-border bg-gray-50/50">
                  <td className="px-4 py-3 font-medium">
                    <Link href="/free-fire-text" className="hover:underline" style={{ color: ACCENT }}>
                      FF Invisible Text
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    Generates invisible Unicode characters for Free Fire nicknames
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    Free Fire blank names, clan tags, unique identities
                  </td>
                </tr>

                <tr className="border-t border-border bg-white">
                  <td className="px-4 py-3 font-medium text-foreground">
                    <Link href="/text-spacer" className="hover:underline" style={{ color: ACCENT }}>
                      Text Spacer
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    Adds custom spacing between letters, words, or lines
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    Formatting text, styling Instagram captions, improving readability
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Common Mistakes */}
        <div className="max-w-4xl mx-auto border-t border-border pt-10 space-y-4">
          <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold">Common Mistakes to Avoid</h2>
          <ul className="space-y-3">
            {[
              "Do not paste heavily formatted content from Word documents — plain text works best.",
              "Check punctuation after reversing text, as exclamation marks, brackets, and question marks move to the start of the string.",
              "Make sure reversed text fits your platform's character limits before posting.",
              "Do not confuse simple backwards text with rotated typography—if you want letters flipped vertically, switch to our Upside Down Text Generator.",
            ].map((tip, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-red-100 text-red-500 text-xs font-semibold flex items-center justify-center">!</span>
                <span className="text-muted-foreground leading-relaxed text-sm">{tip}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* FAQ */}
        <div className="max-w-4xl mx-auto border-t border-border pt-10 space-y-4">
          <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold">Frequently Asked Questions</h2>
          <FaqAccordion items={faqs} testIdPrefix="faq-toggle" />
        </div>

        {/* Final Thoughts */}
        <div className="max-w-4xl mx-auto border-t border-border pt-10 pb-12 space-y-4">
          <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold">Final Thoughts</h2>
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              The Reverse Text Generator is a practical and creative tool for anyone who wants to flip text quickly and easily.
              Whether you are creating social media content, testing string algorithms, or experimenting with{" "}
              <Link href="/upside-down-text" className="text-primary hover:underline font-medium">
                upside down text
              </Link>
              ,{" "}
              <Link href="/mirror-text-generator" className="text-primary hover:underline font-medium">
                mirror text
              </Link>
              ,{" "}
              <Link href="/" className="text-primary hover:underline font-medium">
                invisible text
              </Link>
              , and{" "}
              <Link href="/free-fire-text" className="text-primary hover:underline font-medium">
                Free Fire invisible names
              </Link>
              , this tool gives you instant and reliable results.
            </p>
            <p>Try it now and transform your text in seconds.</p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
