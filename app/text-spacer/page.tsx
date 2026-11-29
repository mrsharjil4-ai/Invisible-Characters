import Image from "next/image";
import Link from "next/link";
import { Layout } from "@/components/Layout";
import { StructuredData } from "@/components/StructuredData";
import { FaqAccordion } from "@/components/FaqAccordion";
import { TextSpacerTool } from "@/components/tools/TextSpacerClient";
import { AlignVerticalSpaceAround } from "lucide-react";

const textSpacerImage = { src: "/images/text-spacer.webp" };

const ACCENT = "#00a884";

const faqs = [
  { q: "Does Text Spacer work on Instagram?", a: "Yes — it is specially designed for Instagram captions and bios. The invisible characters keep your line breaks intact when you paste the text." },
  { q: "Are the spaces visible?", a: "No. The tool inserts invisible Unicode characters (Braille Pattern Blank U+2800) that look completely empty but are recognized as valid characters by social media apps." },
  { q: "Is Text Spacer free to use?", a: "Yes, completely free. There is no signup, no registration, and no usage limit." },
  { q: "Can I use it on mobile?", a: "Yes. The tool is fully responsive and works perfectly on Android and iOS devices." },
  { q: "Does it work on Facebook and TikTok?", a: "Yes. The same technique works on Facebook, TikTok, WhatsApp, Threads, and most other social platforms that support Unicode." },
  { q: "Will my text or formatting change?", a: "No. Your original words, punctuation, emojis, and paragraph structure remain exactly as you typed them — only blank lines are filled with an invisible character (and styled letters are swapped if you pick a font style)." },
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
  name: "Text Spacer — Instagram Line Break & Spacing Tool",
  url: "https://invisiblecharacters.io/text-spacer",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  description:
    "Add clean line breaks, aesthetic letter spacing, and stylish Unicode fonts for Instagram captions, bios, TikTok, and WhatsApp.",
};

const features = [
  { title: "Add Line Breaks for Instagram", description: "Insert invisible Unicode spacing so your captions and bios keep paragraph breaks when posted.", bg: "var(--soft-blue-bg)", border: "var(--soft-blue-border)" },
  { title: "Maintain Spacing in Bios & Comments", description: "Stop Instagram and Facebook from collapsing your text into a single block.", bg: "var(--soft-blue-bg)", border: "var(--soft-blue-border)" },
  { title: "Stylish Unicode Fonts", description: "Bold, Italic, Script, Double-struck, Monospace, Sans-serif, and Underline — convert your spaced text in one click.", bg: "var(--soft-blue-bg)", border: "var(--soft-blue-border)" },
  { title: "One-Click Copy", description: "Copy the spaced version of your text to the clipboard with a single tap, ready to paste.", bg: "var(--soft-blue-bg)", border: "var(--soft-blue-border)" },
  { title: "Works On All Devices", description: "Fully responsive design — works on phones, tablets, and desktops without any installation.", bg: "var(--soft-blue-bg)", border: "var(--soft-blue-border)" },
  { title: "No Login Required", description: "Free to use forever with no signup, no account, and no tracking of your text.", bg: "var(--soft-blue-bg)", border: "var(--soft-blue-border)" },
];

const useCases = [
  { title: "Instagram Captions", desc: "Format long captions with clean paragraphs that keep their line breaks after posting." },
  { title: "Instagram Bio Spacing", desc: "Stack bio lines neatly instead of seeing them collapse into one cramped row." },
  { title: "TikTok Captions", desc: "Make TikTok descriptions easier to read by adding visible structure and breathing room." },
  { title: "Facebook Posts", desc: "Improve engagement with well-spaced posts that readers can quickly scan." },
  { title: "WhatsApp Messages", desc: "Send neatly formatted messages, statuses, or broadcasts with proper line breaks." },
  {
    title: "Stylish Text Formatting",
    desc: (
      <>
        Combine spacing with{" "}
        <Link href="/unicode-text-converter" className="text-primary hover:text-primary/80 transition-colors">
          Unicode fonts
        </Link>{" "}
        for unique, eye-catching content. You can also reflect lines with{" "}
        <Link href="/mirror-text-generator" className="text-primary hover:text-primary/80 transition-colors">
          Mirror Text
        </Link>{" "}
        or flip captions 180° using{" "}
        <Link href="/upside-down-text" className="text-primary hover:text-primary/80 transition-colors">
          Upside Down Text
        </Link>.
      </>
    ),
  },
];

export default function TextSpacer() {
  return (
    <Layout>
      <StructuredData schema={faqSchema} />
      <StructuredData schema={appSchema} />
      <div className="space-y-4">
        {/* Hero */}
        <div className="text-left sm:text-center space-y-3 sm:space-y-6 py-3 sm:py-6 md:py-10">
          <div
            className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 py-1 sm:px-4 sm:py-1.5 rounded-full text-[11px] sm:text-sm font-semibold sm:mb-2 border leading-tight max-w-full"
            style={{ backgroundColor: `${ACCENT}15`, color: ACCENT, borderColor: `${ACCENT}30` }}
          >
            <AlignVerticalSpaceAround className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
            <span>Instagram Line Breaker</span>
          </div>
          <h1 className="text-[1.65rem] sm:text-4xl md:text-6xl font-display font-semibold tracking-tight leading-[1.2] sm:leading-tight">
            Text Spacer — Add{" "}
            <span style={{ color: ACCENT }}>Line Breaks &amp; Spaces</span>{" "}
            For Instagram
          </h1>
          <p className="text-sm sm:text-lg md:text-xl text-muted-foreground max-w-6xl sm:mx-auto leading-relaxed">
            Create perfect line breaks for Instagram captions, bios, and comments. Fix spacing issues
            instantly using our Text Spacer tool. Paste your text below and generate formatted spacing.
            Pair this with <Link href="/mirror-text-generator" className="text-primary hover:text-primary/80 transition-colors"> mirror text</Link> to create flipped or mirrored paragraph styles when you want a reflective effect.
          </p>
        </div>

        {/* Interactive Tool */}
        <TextSpacerTool />

        {/* Tool Description */}
        <div className="max-w-4xl mx-auto space-y-4 text-muted-foreground leading-relaxed pt-8 border-t border-border">
          <p>
            You can&apos;t always add proper spacing or line breaks on Instagram. Even if you press
            <strong className="text-foreground"> &ldquo;Enter&rdquo;</strong>, your caption may appear as one block of text.
            That&apos;s where <strong className="text-foreground">Text Spacer</strong> helps.
          </p>
          <p>
            This tool automatically adds invisible Unicode characters to your text so that line breaks and
            spaces stay intact when pasted into Instagram, Facebook, or other apps. Whether you are writing
            captions, bios, or comments, Text Spacer ensures your text looks clean, readable, and professional.
          </p>
        </div>

        {/* What is TextSpacer */}
        <div className="max-w-4xl mx-auto border-t border-border pt-10 space-y-4">
          <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold">What is Text Spacer?</h2>
          <p className="text-muted-foreground leading-relaxed">
            Text Spacer is a free online tool that helps users add <Link href="/" className="text-primary hover:text-primary/80 transition-colors">
              invisible spacing
            </Link> and line breaks to their
            text. It is most commonly used for <strong className="text-foreground">Instagram captions</strong>{" "}
            and <strong className="text-foreground">bios</strong> where normal spacing does not work properly.
            The tool runs entirely in your browser — your text is never sent to a server, never stored, and
            never tracked.
          </p>
        </div>

        {/* Why Instagram Removes Line Breaks */}
        <div className="max-w-4xl mx-auto border-t border-border pt-10 space-y-4">
          <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold">Why Instagram Removes Line Breaks</h2>
          <p className="text-muted-foreground leading-relaxed">
            Instagram often removes standard line breaks because of the way its formatting rules clean up
            white space. Empty lines between paragraphs are treated as trailing whitespace and stripped out
            before the post goes live. Text Spacer solves this problem by inserting an invisible Unicode
            character on each blank line, so the platform sees a real character there and keeps the spacing
            exactly where you want it.
          </p>
        </div>

        {/* How It Works */}
        <div className="max-w-4xl mx-auto border-t border-border pt-10 space-y-4">
          <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold">How It Works</h2>
          <p className="text-muted-foreground leading-relaxed">
            Text Spacer uses special Unicode space characters that are invisible but recognized by social
            media platforms. Instead of submitting an empty line — which Instagram, Facebook, and TikTok
            usually strip out — the tool inserts a Braille Pattern Blank (U+2800) on each blank line.
            The result is text that looks identical to what you typed, but with paragraph breaks that
            actually survive after posting.
          </p>
          <div className="space-y-4">
            {[
              {
                n: 1,
                title: "Paste Your Text",
                desc: (
                  <>
                    Type or paste your caption, bio, or comment into the input box above. Use{" "}
                    <Link href="/" className="text-primary hover:text-primary/80 transition-colors">
                      blank lines
                    </Link>{" "}
                    wherever you want a paragraph break.
                  </>
                ),
              },
              { n: 2, title: "Pick a Font Style (Optional)", desc: "Choose Bold, Italic, Script, Double-struck, Monospace, Sans-serif, or Underline to convert your letters into stylish Unicode characters." },
              { n: 3, title: "Watch the Spaced Text Appear", desc: "The tool processes your text instantly and inserts an invisible Unicode character on each blank line — no extra click needed." },
              { n: 4, title: "Copy the Output", desc: "Press the Copy to Clipboard button. The spaced text is now ready on your clipboard." },
              { n: 5, title: "Paste in Instagram or Any App", desc: "Open Instagram, Facebook, TikTok, or WhatsApp and paste — the formatting will remain exactly as intended." },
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
        </div>

        {/* TextSpacer Image */}
        <div className="max-w-4xl mx-auto border-t border-border pt-10 pb-8">
          <Image
            src={textSpacerImage.src}
            alt="Text Spacer demo"
            width={1952}
            height={1280}
            className="w-full h-auto rounded-2xl shadow-lg border border-border"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Features */}
        <div className="max-w-5xl mx-auto border-t border-border pt-10 space-y-4">
          <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold">Key Features</h2>
          <p className="text-muted-foreground leading-relaxed">
            Text Spacer is built to be the simplest, fastest way to fix Instagram spacing problems. Here is
            what makes it stand out:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {features.map((f, i) => (
              <div
                key={i}
                className="rounded-xl p-5 border transition-shadow hover:shadow-sm"
                style={{ backgroundColor: f.bg, borderColor: f.border }}
              >
                <h3 className="text-base font-semibold text-foreground mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Use Cases */}
        <div className="max-w-5xl mx-auto border-t border-border pt-10 space-y-5">
          <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold">Use Cases</h2>
          <p className="text-muted-foreground leading-relaxed">Text Spacer is perfect for:</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {useCases.map((u) => (
              <div
                key={u.title}
                className="rounded-xl p-4 border bg-white"
                style={{ borderColor: `${ACCENT}25` }}
              >
                <h3 className="text-base font-semibold text-foreground mb-1">{u.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{u.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Why Use TextSpacer */}
        <div className="max-w-4xl mx-auto border-t border-border pt-10 space-y-4">
          <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold">Why Use Text Spacer?</h2>
          <p className="text-muted-foreground leading-relaxed">
            Clean formatting improves readability and engagement. Instead of messy text blocks, you get:
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {["Clear paragraphs", "Better structure", "More professional look"].map((item) => (
              <li
                key={item}
                className="rounded-xl p-4 border text-center font-medium text-foreground"
                style={{ backgroundColor: `${ACCENT}10`, borderColor: `${ACCENT}30` }}
              >
                {item}
              </li>
            ))}
          </ul>
          <p className="text-muted-foreground leading-relaxed">
            This helps increase user interaction and makes your content stand out — especially on platforms
            where presentation directly impacts how many people read your full caption.
          </p>
        </div>

        {/* FAQ */}
        <div className="max-w-4xl mx-auto border-t border-border pt-10 space-y-4">
          <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold">FAQs About Text Spacer</h2>
          <FaqAccordion items={faqs} testIdPrefix="faq-toggle-ts" />
        </div>

        {/* Final Thoughts */}
        <div className="max-w-4xl mx-auto border-t border-border pt-10 pb-12 space-y-4">
          <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold">Final Thoughts</h2>
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>Text Spacer is the easiest way to fix Instagram&apos;s line break problem and make your captions, bios, and comments look polished. With one click you get clean paragraphs that survive after posting, in any of seven stylish Unicode font variants, on any device, with no signup required.</p>

            <p>For even more creative control, you can also use tools like <Link href="/upside-down-text" className="text-primary hover:text-primary/80 transition-colors">Upside Down Text</Link> and <Link href="/reverse-text" className="text-primary hover:text-primary/80 transition-colors">Reverse Text</Link> to experiment with unique caption styles that stand out on Instagram. Try it now — paste your text, pick a style, and copy the result as it appears.</p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
