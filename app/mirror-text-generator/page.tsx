import Image from "next/image";
import Link from "next/link";
import { Layout } from "@/components/Layout";
import { StructuredData } from "@/components/StructuredData";
import { FaqAccordion } from "@/components/FaqAccordion";
import { MirrorTextCard } from "@/components/tools/MirrorTextClient";
import { RefreshCw } from "lucide-react";

const MirrorTextImage = { src: "/images/mirror-text.webp" };

const ACCENT = "#00a884";

const faqs = [
  {
    q: "Does mirror text work on Instagram, WhatsApp, and Discord?",
    a: "Yes. Mirror text uses standard Unicode characters rather than custom fonts or CSS rules, so reflected letters paste cleanly into Instagram bios, WhatsApp chats, Discord nicknames, TikTok captions, and X posts without reverting back to normal text.",
  },
  {
    q: "What is the difference between Mirror Text, Reverse Text, and Upside Down Text?",
    a: "Reverse Text only reverses letter order while keeping glyphs upright. Mirror Text reflects characters horizontally like looking in a mirror (for example, Hello becomes ollɘH). Upside Down Text rotates glyphs 180 degrees vertically so reading them requires turning the screen upside down.",
  },
  {
    q: "When should I use Mirror Words instead of full Mirror Text?",
    a: "Use full Mirror Text when you want an entire sentence reflected right-to-left like glass typography. Choose Mirror Words when you want sentence word order preserved left-to-right while mirroring the letters inside each word individually.",
  },
  {
    q: "Why do symmetric letters like A, H, O, and M stay the same?",
    a: "Letters such as A, H, I, M, O, T, V, W, X, and Y already have vertical symmetry—meaning their left and right halves match in a real mirror. Asymmetric letters such as b, c, d, e, p, q, E, F, J, L, and P are swapped for reflected Unicode lookalikes.",
  },
  {
    q: "What does the Reverse: ON / OFF button do?",
    a: "With Reverse ON, characters are both mirrored and reversed in order so the whole phrase reads cleanly when held up to a mirror. Turning Reverse OFF keeps your original reading direction while still swapping individual letters for their mirrored equivalents.",
  },
  {
    q: "Is my text stored or sent to a server?",
    a: "No. Every transformation runs locally inside your browser using JavaScript. Nothing you type or paste is logged, uploaded, or shared anywhere.",
  },
  {
    q: "Is the Mirror Text Generator free to use?",
    a: "Yes, it is 100% free with unlimited conversions, no account signup, and full support across desktop and mobile browsers.",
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
  name: "Mirror Text Generator",
  url: "https://invisiblecharacters.io/mirror-text-generator",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  description:
    "Free online Unicode mirror text converter that reflects letters horizontally for bios, creative posts, gaming names, and window decals.",
};

const features = [
  "Real-time mirror text generation as you type",
  "Complete lowercase, uppercase, digit, and bracket Unicode mapping",
  "Dedicated Mirror Text and Mirror Words modes",
  "Reverse Order toggle (ON/OFF) for custom reading direction",
  "One-click clipboard copy compatible with major social apps",
  "100% client-side privacy with no login or data tracking",
];

export default function MirrorTextGenerator() {
  return (
    <Layout>
      <StructuredData schema={faqSchema} />
      <StructuredData schema={appSchema} />

      <div className="space-y-4">
        {/* Hero + Tool — two-column layout */}
        <div className="py-3 sm:py-6 md:py-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-10 lg:gap-14 items-center">
            {/* Left: Hero Text */}
            <div className="space-y-3 sm:space-y-6 text-left">
              <div
                className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 py-1 sm:px-4 sm:py-1.5 rounded-full text-[11px] sm:text-sm font-medium border leading-tight max-w-full"
                style={{
                  backgroundColor: `${ACCENT}15`,
                  color: ACCENT,
                  borderColor: `${ACCENT}25`,
                }}
              >
                <RefreshCw className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
                <span>Mirror Text Generator</span>
              </div>
              <h1 className="text-[1.65rem] sm:text-4xl md:text-5xl lg:text-6xl font-display font-semibold tracking-tight leading-[1.2] sm:leading-tight">
                Instant Mirror Text Converter And{" "}
                <span style={{ color: ACCENT }}>Generator</span>
              </h1>
              <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed">
                Convert normal text into a flipped and mirrored version using
                special Unicode characters. Perfect for creative posts and
                stylish usernames.
              </p>
              <p className="text-xs sm:text-base text-muted-foreground">
                Over{" "}
                <span className="font-semibold" style={{ color: ACCENT }}>
                  850,000
                </span>{" "}
                mirror texts created with a total of{" "}
                <span className="font-semibold" style={{ color: ACCENT }}>
                  3.2 million
                </span>{" "}
                characters transformed.
              </p>
            </div>

            {/* Right: Step-based Tool Card */}
            <div>
              <MirrorTextCard />
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto border-t border-border pt-10 space-y-4">
          <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold">
            What is Mirror Text?
          </h2>
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              Mirror text is a horizontal typography effect where characters are
              reflected left-to-right and reversed in reading order so the
              phrase looks just like a reflection seen in a physical mirror.
              Unlike image filters or CSS transforms, mirrored output is built
              from genuine Unicode lookalike symbols that survive copying and
              pasting into plain-text fields.
            </p>
            <p>
              If you specifically want text rotated 180 degrees vertically so
              people must turn their phone to read it, try our{" "}
              <Link
                href="/upside-down-text"
                className="text-primary hover:underline font-medium"
              >
                Upside Down Text Generator
              </Link>
              . Mirror text also pairs seamlessly with{" "}
              <Link href="/" className="text-primary hover:underline font-medium">
                Invisible Text
              </Link>{" "}
              for hidden spacing and with{" "}
              <Link
                href="/free-fire-text"
                className="text-primary hover:underline font-medium"
              >
                FF Invisible Text
              </Link>{" "}
              when designing distinctive gamer nicknames.
            </p>
            <div
              className="rounded-xl p-4 border font-mono text-sm space-y-1"
              style={{
                backgroundColor: `${ACCENT}08`,
                borderColor: `${ACCENT}25`,
              }}
            >
              <p>
                <strong className="text-foreground">Normal:</strong> Hello World
              </p>
              <p style={{ color: ACCENT }}>
                <strong className="text-foreground">Full Mirror:</strong>{" "}
                {"blɿoW ollɘH".replace("ɿ", "ɹ")}
              </p>
              <p style={{ color: ACCENT }}>
                <strong className="text-foreground">Mirror Words:</strong>{" "}
                {"ollɘH blɹoW"}
              </p>
            </div>
            <p>
              Because the conversion runs strictly on Unicode code points, your
              reflected phrases work across modern smartphones, tablets, and
              desktop browsers without installing any font packs.
            </p>
          </div>
        </div>

        {/* Featured image: placed after "What is Mirror Text" section */}
        <div className="max-w-4xl mx-auto pt-6">
          <div className="rounded-2xl overflow-hidden shadow-md">
            <Image
              src={MirrorTextImage.src}
              alt="Mirror Text Generator - featured"
              width={1952}
              height={1280}
              className="w-full h-auto object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        <div className="max-w-4xl mx-auto border-t border-border pt-10 space-y-6">
          <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold">
            How Mirror Text Works &amp; Mirror Modes
          </h2>
          <div className="text-muted-foreground leading-relaxed space-y-3">
            <p>
              <strong className="text-foreground">
                1. Horizontal Character Mapping:
              </strong>{" "}
              Every asymmetrical letter, digit, and bracket is matched with its
              closest horizontally reflected Unicode equivalent—for example,{" "}
              <span className="font-mono text-foreground">e → ɘ</span>,{" "}
              <span className="font-mono text-foreground">c → ɔ</span>,{" "}
              <span className="font-mono text-foreground">E → Ǝ</span>, and{" "}
              <span className="font-mono text-foreground">( → )</span>.
            </p>
            <p>
              <strong className="text-foreground">
                2. Reading-Order Reversal:
              </strong>{" "}
              When <strong>Reverse: ON</strong> is active, the mapped string is
              also reversed from end to start so the text reads naturally inside
              an actual mirror or glass reflection. Toggling{" "}
              <strong>Reverse: OFF</strong> keeps your normal left-to-right
              order while still substituting reflected letters.
            </p>
            <p>
              <strong className="text-foreground">
                3. Word-by-Word Reflection:
              </strong>{" "}
              Choosing <strong>Mirror Words</strong> preserves the original
              position of every word in your sentence while reflecting each word
              individually—ideal for readable yet stylized captions.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              {
                title: "Full Mirror (Reverse ON)",
                before: "Mirror Text",
                after: "ʇxɘT ɹoɹɹᴉM",
              },
              {
                title: "Mirror Words Mode",
                before: "Mirror Text",
                after: "ɹoɹɹᴉM ʇxɘT",
              },
              {
                title: "Letters Only (Reverse OFF)",
                before: "Mirror Text",
                after: "Miɹɹoɹ Tɘxʇ",
              },
            ].map((ex) => (
              <div
                key={ex.title}
                className="rounded-xl border border-border bg-white p-4 space-y-1.5"
              >
                <p className="font-semibold text-sm text-foreground">
                  {ex.title}
                </p>
                <p className="text-xs text-muted-foreground">
                  Input: {ex.before}
                </p>
                <p
                  className="text-sm font-semibold"
                  style={{ color: ACCENT }}
                >
                  {ex.after}
                </p>
              </div>
            ))}
          </div>

          <h3 className="text-[1.5rem] sm:text-2xl font-semibold pt-2">Key Features</h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {features.map((f, i) => (
              <li key={i} className="flex items-start gap-3">
                <span
                  className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full text-white text-xs font-semibold flex items-center justify-center"
                  style={{ backgroundColor: ACCENT }}
                >
                  ✓
                </span>
                <span className="text-muted-foreground text-sm leading-relaxed">
                  {f}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="max-w-4xl mx-auto border-t border-border pt-10 space-y-5">
          <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold">
            Popular Use Cases for Mirror Text
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            From eye-catching social profiles to clever print previews, mirrored
            lettering adds instant visual contrast where standard text tools
            fall short:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                title: "Instagram Captions & Aesthetic Bios",
                desc: "Drop a reflected tagline or mirrored quote into your Instagram or TikTok bio so visitors pause to decode your profile headline.",
              },
              {
                title: "Stylish Gaming & Discord Usernames",
                desc: "Stand out in Discord member lists, Free Fire guilds, and clan tags by blending mirrored characters with custom Unicode styles.",
              },
              {
                title: "WhatsApp, Telegram & Puzzle Chats",
                desc: "Send playful backwards-reflected riddles, answer keys, or inside jokes in group chats that friends have to read carefully.",
              },
              {
                title: "Glass Signs, Decals & Design Drafts",
                desc: "Quickly preview how short words look in reverse before laying out window decals, iron-on shirt transfers, or ambulance-style graphics.",
              },
            ].map((u) => (
              <div
                key={u.title}
                className="rounded-xl p-4 border transition-shadow duration-300 hover:shadow-sm"
                style={{
                  backgroundColor: "var(--soft-blue-bg)",
                  borderColor: "var(--soft-blue-border)",
                }}
              >
                <h3 className="text-base font-semibold text-foreground mb-1">
                  {u.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {u.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="max-w-4xl mx-auto border-t border-border pt-10 space-y-4">
          <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold">
            Mirror Text vs Upside Down Text vs Reverse Text
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Not sure which transformation fits your post best? Compare how each
            utility on InvisibleCharacters.io alters your characters:
          </p>
          <div className="overflow-x-auto rounded-xl border border-border">
            <table className="w-full text-sm">
              <thead style={{ backgroundColor: ACCENT }}>
                <tr>
                  <th className="px-4 py-3 text-left text-white font-semibold">
                    Tool
                  </th>
                  <th className="px-4 py-3 text-left text-white font-semibold">
                    How It Transforms Text
                  </th>
                  <th className="px-4 py-3 text-left text-white font-semibold">
                    Example (&quot;Hello&quot;)
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-border bg-white">
                  <td className="px-4 py-3 font-semibold text-foreground">
                    Mirror Text Generator
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    Horizontal reflection + reversed order
                  </td>
                  <td className="px-4 py-3 font-mono text-foreground">ollɘH</td>
                </tr>
                <tr className="border-t border-border bg-gray-50/50">
                  <td className="px-4 py-3 font-medium">
                    <Link
                      href="/upside-down-text"
                      className="hover:underline font-semibold"
                      style={{ color: ACCENT }}
                    >
                      Upside Down Text Generator
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    Full 180° vertical inversion + order flip
                  </td>
                  <td className="px-4 py-3 font-mono text-foreground">ollǝH</td>
                </tr>
                <tr className="border-t border-border bg-white">
                  <td className="px-4 py-3 font-medium">
                    <Link
                      href="/reverse-text"
                      className="hover:underline font-semibold"
                      style={{ color: ACCENT }}
                    >
                      Reverse Text Generator
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    Reverses letter sequence with upright characters
                  </td>
                  <td className="px-4 py-3 font-mono text-foreground">olleH</td>
                </tr>
                <tr className="border-t border-border bg-gray-50/50">
                  <td className="px-4 py-3 font-medium">
                    <Link
                      href="/unicode-text-converter"
                      className="hover:underline font-semibold"
                      style={{ color: ACCENT }}
                    >
                      Unicode Text Converter
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    Converts letters into Script, Fraktur, Bold &amp; aesthetic
                    styles
                  </td>
                  <td
                    className="px-4 py-3 text-foreground text-base"
                    style={{
                      fontFamily:
                        "var(--font-outfit), var(--font-noto-math), 'Cambria Math', 'Segoe UI Symbol', 'Apple Symbols', sans-serif",
                    }}
                  >
                    {"\u210B\u212F\u{1D4C1}\u{1D4C1}\u2134 / \u210C\u{1D522}\u{1D529}\u{1D529}\u{1D52C}"}
                  </td>
                </tr>
                <tr className="border-t border-border bg-white">
                  <td className="px-4 py-3 font-medium">
                    <Link
                      href="/"
                      className="hover:underline font-semibold"
                      style={{ color: ACCENT }}
                    >
                      Invisible Text Generator
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    Copies blank Unicode characters for empty names &amp;
                    spacing
                  </td>
                  <td className="px-4 py-3 font-mono text-muted-foreground">
                    [ U+3164 ]
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="max-w-4xl mx-auto border-t border-border pt-10 space-y-4">
          <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold">
            Tips for Best Mirror Text Results
          </h2>
          <ul className="space-y-3">
            {[
              "Keep important links, hashtags, and accessibility text in standard characters—use mirror text for short headlines, bios, and decorative notes.",
              "If a word contains many symmetric capitals (like MOM or WOW), mix lowercase letters so the reflected effect looks much clearer.",
              "For vertical 180-degree flipping instead of horizontal mirror reflection, switch to our Upside Down Text Generator.",
              "Use TextSpacer alongside mirrored text when you want clean line breaks in Instagram captions.",
            ].map((tip, i) => (
              <li key={i} className="flex items-start gap-3">
                <span
                  className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full text-white text-xs font-semibold flex items-center justify-center"
                  style={{ backgroundColor: ACCENT }}
                >
                  ✓
                </span>
                <span className="text-muted-foreground text-sm leading-relaxed">
                  {tip}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="max-w-4xl mx-auto border-t border-border pt-10 space-y-4">
          <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold">
            Frequently Asked Questions
          </h2>
          <FaqAccordion items={faqs} />
        </div>

        <div className="max-w-4xl mx-auto border-t border-border pt-10 pb-12 space-y-4">
          <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold">
            Final Notes &amp; Related Tools
          </h2>
          <div className="space-y-3 text-muted-foreground leading-relaxed">
            <p>
              Not every Latin character has an exact mirrored symbol in the
              Unicode standard, so a few symmetric letters remain unchanged while
              asymmetric letters adopt the closest visually balanced glyph across
              modern system fonts.
            </p>
            <p>
              Explore our other free text utilities to complete your formatting
              workflow:{" "}
              <Link
                href="/upside-down-text"
                className="text-primary hover:underline font-medium"
              >
                Upside Down Text Generator
              </Link>
              ,{" "}
              <Link
                href="/reverse-text"
                className="text-primary hover:underline font-medium"
              >
                Reverse Text Generator
              </Link>
              ,{" "}
              <Link
                href="/unicode-text-converter"
                className="text-primary hover:underline font-medium"
              >
                Unicode Text Converter
              </Link>
              ,{" "}
              <Link
                href="/text-spacer"
                className="text-primary hover:underline font-medium"
              >
                TextSpacer
              </Link>
              ,{" "}
              <Link
                href="/text-repeater"
                className="text-primary hover:underline font-medium"
              >
                Text Repeater
              </Link>
              , and{" "}
              <Link
                href="/"
                className="text-primary hover:underline font-medium"
              >
                Invisible Text Generator
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
