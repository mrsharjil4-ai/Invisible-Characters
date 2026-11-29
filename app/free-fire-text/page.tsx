import Image from "next/image";
import Link from "next/link";
import { Layout } from "@/components/Layout";
import { StructuredData } from "@/components/StructuredData";
import { FaqAccordion } from "@/components/FaqAccordion";
import {
  FreeFireGameCards,
  FreeFireGeneratorCard,
} from "@/components/tools/FreeFireClient";
import { Flame, Shield, Zap } from "lucide-react";

const ffInvisibleImage = { src: "/images/ff-invisible-text.webp" };
const ffInvisibleMessageImage = { src: "/images/invisible-text-ff-message.webp" };

const faqs = [
  {
    q: "Can I get banned for using invisible text in Free Fire?",
    a: "No. Invisible text uses valid Unicode characters. It is not a hack or cheat. The game accepts these characters as legitimate input.",
  },
  {
    q: "How many characters or spaces are allowed in a Free Fire nickname?",
    a: "The limit may change with updates, but generally around 12–14 visible characters. Invisible characters also count toward the limit.",
  },
  {
    q: "Does this work on Android and iPhone?",
    a: "Yes. Invisible text works on both platforms because it uses Unicode characters supported by the game.",
  },
  {
    q: "Is it still working in 2026?",
    a: "Yes, as long as the game continues to accept these Unicode characters.",
  },
  {
    q: "Can I use invisible text in clan names?",
    a: "Yes, it can also be used in clan names or team tags.",
  },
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
  name: "Free Fire Invisible Text & Nickname Generator",
  url: "https://invisiblecharacters.io/free-fire-text",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  description:
    "Generate invisible Unicode characters and blank spaces for Free Fire and PUBG nicknames and guild tags.",
};

export default function FreeFire() {
  return (
    <Layout>
      <StructuredData schema={faqSchema} />
      <StructuredData schema={appSchema} />
      <div className="space-y-4">
        {/* Hero + Generator — two-column layout */}
        <div className="py-3 sm:py-6 md:py-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-10 lg:gap-14 items-center">
            {/* Left: Hero Text */}
            <div className="space-y-3 sm:space-y-5 text-left">
              <div
                className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 py-1 sm:px-4 sm:py-1.5 rounded-full text-[11px] sm:text-sm font-medium border leading-tight max-w-full"
                style={{
                  backgroundColor: "#00a88415",
                  color: "#00a884",
                  borderColor: "#00a88440",
                }}
              >
                <Flame className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
                <span>Free Fire Invisible Text Generator</span>
              </div>
              <h1 className="text-[1.65rem] sm:text-4xl md:text-5xl lg:text-6xl font-display font-semibold tracking-tight leading-[1.2] sm:leading-tight">
                Free Fire{" "}
                <span className="text-gradient">Invisible Name Text</span>{" "}
                Generator
              </h1>
              <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed">
                Create blank nicknames for Free Fire using Unicode{" "}
                <Link
                  href="/"
                  className="text-primary hover:text-primary/80 transition-colors"
                >
                  invisible characters
                </Link>
                . Choose your generator mode, set the length, copy, and paste
                directly into your profile.
              </p>
              <p className="text-xs sm:text-base text-muted-foreground">
                Trusted by{" "}
                <span className="font-semibold" style={{ color: "#00a884" }}>
                  1,200,000+
                </span>{" "}
                Free Fire players with over{" "}
                <span className="font-semibold" style={{ color: "#00a884" }}>
                  4.8 million
                </span>{" "}
                invisible names generated.
              </p>
            </div>

            {/* Right: Step-based Generator Card */}
            <div>
              <FreeFireGeneratorCard />
            </div>
          </div>
        </div>

        {/* Game Section Pills + Collapsible Cards */}
        <FreeFireGameCards />

        <div className="max-w-4xl mx-auto border-t border-border pt-5 space-y-4"></div>
        {/* Intro Content */}
        <div className="max-w-4xl mx-auto space-y-4 text-muted-foreground leading-relaxed">
          <p>
            In Free Fire, your nickname is part of your identity. Many players
            want a unique name that stands out. Some prefer stylish symbols.
            Others want something clean and mysterious — like an invisible name.
          </p>
          <p>
            If you&apos;ve ever tried to add a space to your Free Fire nickname and
            received an error, don&apos;t worry. Common spaces don&apos;t work, but
            special Unicode characters are accepted as valid characters by the
            system even though they look like spaces.
          </p>
        </div>

        {/* What Is FF Invisible Text */}
        <div className="max-w-4xl mx-auto border-t border-border pt-10 space-y-4">
          <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold">
            What Is Free Fire Invisible Text?
          </h2>
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              Free Fire invisible text is not a normal space. It is a special
              Unicode character that looks empty but is still recognized as a
              valid character by the system.
            </p>
            <p>
              When you press the spacebar on your keyboard, you create a
              standard space. Free Fire blocks these spaces in certain
              positions. However, some Unicode characters appear blank but are
              technically different from regular spaces.
            </p>
            <p>Two commonly used invisible characters are:</p>
            <ul className="space-y-2 pl-4">
              <li className="flex items-start gap-2">
                <span
                  className="mt-1.5 w-2 h-2 rounded-full flex-shrink-0"
                  style={{ backgroundColor: "#00a884" }}
                />
                <span>
                  <strong className="text-foreground">
                    Hangul Filler (U+3164)
                  </strong>{" "}
                  — Often works best in Free Fire
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 w-2 h-2 rounded-full bg-blue-500 flex-shrink-0" />
                <span>
                  <strong className="text-foreground">
                    Braille Pattern Blank (U+2800)
                  </strong>{" "}
                  — Alternative option if needed
                </span>
              </li>
            </ul>
            <p>These characters allow players to:</p>
            <ul className="space-y-1 pl-4 list-disc">
              <li>Create a fully invisible nickname</li>
              <li>Add blank space between stylish symbols</li>
              <li>Make a name look clean and minimal</li>
              <li>Create a hidden or mysterious identity</li>
            </ul>
          </div>
        </div>

        {/* Why Players Use */}
        <div className="max-w-4xl mx-auto border-t border-border pt-10 space-y-4">
          <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold">
            Why Players Use Invisible Names in Free Fire
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
            {[
              {
                title: "Unique Identity",
                desc: "A blank or minimal name stands out in matches.",
                bg: "var(--soft-blue-bg)",
                border: "var(--soft-blue-border)",
              },
              {
                title: "Clean Look",
                desc: "Some players prefer a simple and silent style.",
                bg: "var(--soft-blue-bg)",
                border: "var(--soft-blue-border)",
              },
              {
                title: "Creative Design",
                desc: "Invisible space can be combined with symbols.",
                bg: "var(--soft-blue-bg)",
                border: "var(--soft-blue-border)",
              },
              {
                title: "Clan Customization",
                desc: "Useful in clan tags and team names.",
                bg: "var(--soft-blue-bg)",
                border: "var(--soft-blue-border)",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl p-4 border transition-shadow duration-300 hover:shadow-sm "
                style={{ backgroundColor: item.bg, borderColor: item.border }}
              >
                <h3 className="text-base font-semibold text-foreground mb-1">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
          <p className="text-muted-foreground leading-relaxed pt-2">
            It is not a hack. It simply uses supported Unicode characters.
          </p>
        </div>

        {/* Step-by-Step Guide */}
        <div className="max-w-4xl mx-auto border-t border-border pt-10 space-y-6">
          <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold">
            How to Create a Free Fire Hidden Name
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            The easiest way to create{" "}
            <Link
              href="/"
              className="text-primary hover:text-primary/80 transition-colors"
            >
              invisible text
            </Link>{" "}
            is by using the generator at the top of this page. Here is how:
          </p>
          <div className="space-y-4">
            {[
              {
                n: 1,
                title: "Select the Quantity",
                desc: "Choose how much invisible text you need. For nicknames, 10–50 characters are usually recommended. Use the + and − buttons or type directly.",
              },
              {
                n: 2,
                title: 'Click "Generate"',
                desc: "The tool will generate blank characters automatically using the selected Unicode mode. The output box will confirm the character count.",
              },
              {
                n: 3,
                title: 'Click "Copy Invisible Text"',
                desc: "Click the copy button to copy the invisible text to your clipboard. The text is invisible — you won't see anything, but it's ready to paste.",
              },
              {
                n: 4,
                title: "Paste in Free Fire",
                desc: "Open Free Fire, go to your profile, tap the edit icon on your nickname, paste the copied text, and save. Your name will now appear blank.",
              },
            ].map((step) => (
              <div key={step.n} className="flex gap-4">
                <div
                  className="flex-shrink-0 w-9 h-9 rounded-full text-white flex items-center justify-center font-semibold"
                  style={{ backgroundColor: "#00a884" }}
                >
                  {step.n}
                </div>
                <div className="space-y-1 pt-1">
                  <h3 className="text-base font-semibold text-foreground">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed text-sm">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FF Invisible Text In Nickname & Message */}
        <div className="max-w-6xl mx-auto border-t border-border pt-10 pb-8 space-y-6">
          <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold">
            Free Fire Invisible Text In Nickname & Message
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Image
              src={ffInvisibleImage.src}
              alt="Free Fire invisible text nickname demo"
              width={1000}
              height={600}
              className="w-full h-48 sm:h-60 md:h-69 rounded-lg sm:rounded-2xl shadow-md sm:shadow-lg border border-border object-cover"
              referrerPolicy="no-referrer"
            />
            <Image
              src={ffInvisibleMessageImage.src}
              alt="Free Fire invisible text message demo"
              width={1599}
              height={714}
              className="w-full h-48 sm:h-60 md:h-69 rounded-lg sm:rounded-2xl shadow-md sm:shadow-lg border border-border object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* Generator Modes Explained */}
        <div className="max-w-4xl mx-auto border-t border-border pt-10 space-y-6">
          <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold">
            Generator Modes Explained
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Our tool works as a{" "}
            <Link
              href="/reverse-text"
              className="text-primary hover:text-primary/80 transition-colors"
            >
              Unicode Text Converter
            </Link>{" "}
            with multiple modes to ensure compatibility and flexibility across
            different platforms.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div
              className="rounded-xl p-5 space-y-2"
              style={{
                border: "1px solid #00a88440",
                backgroundColor: "#00a88410",
              }}
            >
              <div className="flex items-center gap-2">
                <Zap className="h-5 w-5" style={{ color: "#00a884" }} />
                <h3 className="text-base font-semibold text-foreground">
                  Generator A (Primary)
                </h3>
              </div>
              <p className="text-xs font-mono text-muted-foreground">
                U+3164 — Hangul Filler
              </p>
              <p className="text-sm text-muted-foreground">
                Best compatibility with Free Fire. Recommended for most users.
              </p>
            </div>
            <div className="rounded-xl border border-blue-200 bg-blue-50 p-5 space-y-2">
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-blue-500" />
                <h3 className="text-base font-semibold text-foreground">
                  Generator B (Alternate)
                </h3>
              </div>
              <p className="text-xs font-mono text-muted-foreground">
                U+2800 — Braille Pattern Blank
              </p>
              <p className="text-sm text-muted-foreground">
                Useful if Generator A is rejected. Backup option for tricky
                cases.
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-5 space-y-2">
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-gray-400" />
                <h3 className="text-base font-semibold text-foreground">Safe Mode</h3>
              </div>
              <p className="text-xs font-mono text-muted-foreground">
                U+0020 — Standard Space
              </p>
              <p className="text-sm text-muted-foreground">
                Good for testing text formatting. Not fully invisible in most
                cases.
              </p>
            </div>
          </div>
          <p className="text-muted-foreground text-sm">
            If Generator A is rejected, you can switch to Generator B or Safe
            Mode using the tabs in the generator above.
          </p>
        </div>

        {/* Common Problems */}
        <div className="max-w-4xl mx-auto border-t border-border pt-10 space-y-4">
          <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold">
            Common Problems and Solutions
          </h2>
          <div className="space-y-3">
            {[
              {
                problem: "Name Change Failed",
                solution:
                  "Try switching to Generator B in the mode tabs above.",
              },
              {
                problem: "Too Many Characters",
                solution:
                  "Reduce the invisible text quantity to 15–20 characters.",
              },
              {
                problem: "Name Already Taken",
                solution:
                  "Add a small symbol or number alongside the invisible space.",
              },
            ].map((item) => (
              <div
                key={item.problem}
                className="flex flex-col sm:flex-row gap-2 sm:gap-4 p-4 rounded-xl bg-muted/30 border border-border"
              >
                <div className="flex-shrink-0 text-sm font-semibold text-destructive sm:min-w-[160px]">
                  Problem: {item.problem}
                </div>
                <div className="text-sm text-muted-foreground">
                  <span className="text-green-600 font-semibold">
                    Solution:
                  </span>{" "}
                  {item.solution}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Best Practices */}
        <div className="max-w-4xl mx-auto border-t border-border pt-10 space-y-4">
          <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold">
            Best Practices for Using Invisible Text
          </h2>
          <ul className="space-y-3">
            {[
              "Use 15–30 invisible characters for a fully blank nickname look.",
              "Combine with stylish symbols for creative nickname designs.",
              "Test with a small amount before final submission to confirm it works.",
              "Keep your name simple and clean — subtle designs often look more professional.",
              "Do not use excessive characters — stay within the name length limit.",
            ].map((tip, i) => (
              <li key={i} className="flex items-start gap-3">
                <span
                  className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full text-xs font-semibold flex items-center justify-center"
                  style={{ backgroundColor: "#00a88420", color: "#00a884" }}
                >
                  {i + 1}
                </span>
                <span className="text-muted-foreground leading-relaxed">
                  {tip}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Creative Nickname Ideas */}
        <div className="max-w-4xl mx-auto border-t border-border pt-10 space-y-4">
          <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold">
            Creative Nickname Ideas
          </h2>

          <p className="text-muted-foreground leading-relaxed">
            You can take your Free Fire nickname to the next level by combining
            invisible text with other creative styles. Instead of using a
            completely blank name, try mixing invisible characters with symbols,
            stylish fonts, or reversed text.
          </p>

          <ul className="space-y-3">
            {[
              "Combine invisible text with stylish symbols to create unique nickname designs.",
              "Use reversed text to create hidden or mysterious-looking names.",
              "Mix Unicode font styles like bold, italic, or gothic for a creative identity.",
              "Keep your design minimal — clean names often stand out more.",
              "Test different combinations to find a style that works in Free Fire.",
            ].map((tip, i) => (
              <li key={i} className="flex items-start gap-3">
                <span
                  className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full text-xs font-semibold flex items-center justify-center"
                  style={{ backgroundColor: "#00a88420", color: "#00a884" }}
                >
                  {i + 1}
                </span>
                <span className="text-muted-foreground leading-relaxed">
                  {tip}
                </span>
              </li>
            ))}
          </ul>

          <p className="text-muted-foreground leading-relaxed">
            You can also use tools like a{" "}
            <Link
              href="/reverse-text"
              className="text-primary hover:text-primary/80 transition-colors"
            >
              Reverse Text Generator
            </Link>
            , a{" "}
            <Link
              href="/text-spacer"
              className="text-primary hover:text-primary/80 transition-colors"
            >
              Text Spacer
            </Link>
            , or a{" "}
            <Link
              href="/unicode-text-converter"
              className="text-primary hover:text-primary/80 transition-colors"
            >
              Unicode Text Converter
            </Link>{" "}
            to experiment with different styles and create a truly unique Free
            Fire nickname.
          </p>
        </div>

        {/* FAQ */}
        <div className="max-w-4xl mx-auto border-t border-border pt-10 space-y-4">
          <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold">
            Frequently Asked Questions
          </h2>
          <FaqAccordion items={faqs} testIdPrefix="faq-toggle" />
        </div>

        {/* Final Step */}
        <div className="max-w-4xl mx-auto border-t border-border pt-10 pb-12 space-y-4">
          <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold">Final Step</h2>
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              Using hidden nicknames in Free Fire has become a popular way to
              make your profile look unique and different from others. Instead
              of trying complicated tricks or unsafe methods, you can generate
              safe, accurate, and fully functional hidden text in a matter of
              seconds with the help of the generator above, which can be easily
              used in your nickname.
            </p>
            <p>
              The key is to use the correct Unicode character and the right
              amount of spacing. With the proper method, you can create:
            </p>
            <ul className="space-y-1 pl-4 list-disc">
              <li>A fully blank name</li>
              <li>Stylish spaced nicknames</li>
              <li>Minimal and clean gaming identity</li>
            </ul>
            <p>
              If Generator A does not work on the first try, switch to Generator
              B — both options are available directly in the tool above. Want to
              combine blank spaces with creative flipped lettering for guild
              bios? Try our{" "}
              <Link
                href="/upside-down-text"
                className="text-primary hover:underline font-medium"
              >
                Upside Down Text Generator
              </Link>
              ,{" "}
              <Link
                href="/unicode-text-converter"
                className="text-primary hover:underline font-medium"
              >
                Unicode Font Converter
              </Link>
              , or{" "}
              <Link
                href="/reverse-text"
                className="text-primary hover:underline font-medium"
              >
                Reverse Text
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
