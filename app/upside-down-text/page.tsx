import Image from "next/image";
import Link from "next/link";
import { Layout } from "@/components/Layout";
import { StructuredData } from "@/components/StructuredData";
import { FaqAccordion } from "@/components/FaqAccordion";
import { UpsideDownWorkspace } from "@/components/tools/UpsideDownClient";
import { ArrowUpDown } from "lucide-react";

const ACCENT = "#00a884";

const FAQS = [
  {
    q: "How can upside-down text stay flipped when I paste it into Instagram or Discord?",
    a: "Nothing on this page relies on CSS rotation or a custom font file. Every letter is swapped for an independent Unicode symbol—borrowed from Latin Extended, Phonetic Extensions, and Mathematical blocks—that already looks upside down. Because social networks store plain Unicode characters, the inverted shapes travel intact wherever you paste them.",
  },
  {
    q: "Why does the default mode also reverse the letter order?",
    a: "If you physically rotate a printed page 180 degrees, the top-left word moves to the bottom-right and every letter spins half a circle. Reversing the sequence alongside flipping each glyph recreates true 180-degree rotation so someone tilting their phone reads your message naturally.",
  },
  {
    q: "Do emojis or line breaks break when flipping multi-line text?",
    a: "No. Our converter splits text by Unicode code points instead of raw UTF-16 units, keeping modern emojis intact rather than splitting them into broken boxes. Multi-line paragraphs also invert line order from bottom to top so full-stanza spoilers read cleanly upside down.",
  },
  {
    q: "Why did this tool skip Hebrew or Arabic lookalike letters for 'l' and ';'?",
    a: "Some online generators borrow right-to-left characters such as Hebrew final nun (ן) or Arabic semicolon (؛). Mixing right-to-left characters inside English sentences triggers the Unicode Bidirectional Algorithm, unexpectedly jumping punctuation around in WhatsApp or Discord. Using strictly left-to-right neutral glyphs keeps spacing predictable.",
  },
  {
    q: "Can I check whether my inverted message is readable without turning my laptop?",
    a: "Yes. Click the 'Preview 180°' button above the output box to rotate the live result upside down right inside the browser. You can verify spelling and spacing immediately, while your clipboard still copies the clean flipped Unicode string.",
  },
  {
    q: "Are there characters that look slightly asymmetric or stay unchanged?",
    a: "Letters such as H, I, N, O, S, X, Z, and digits 0 and 8 already have rotational symmetry, so they remain identical after a 180° turn. A few uppercase letters like Q or J do not have exact Unicode counterparts, so the closest balanced glyphs are used.",
  },
  {
    q: "Should upside-down text be used for accessibility-critical headings or passwords?",
    a: "Avoid using flipped glyphs for navigation menus, legal disclosures, or screen-reader-critical copy, since assistive software reads the phonetic names of rotated symbols (for example, 'turned e') rather than plain English words. Use it for decorative bios, spoilers, riddles, and playful comments.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

const appSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Upside Down Text Generator",
  url: "https://invisiblecharacters.io/upside-down-text",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  description:
    "Browser-based Unicode converter that rotates text 180 degrees with instant preview, emoji preservation, and four flip modes.",
};

export default function UpsideDownTextPage() {
  const heroLeft = (
    <div className="lg:col-span-5 space-y-3 sm:space-y-6 text-left">
      <div
        className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 py-1 sm:px-3.5 sm:py-1.5 rounded-full text-[11px] sm:text-sm font-medium border leading-tight max-w-full"
        style={{
          backgroundColor: `${ACCENT}12`,
          color: "#047857",
          borderColor: `${ACCENT}28`,
        }}
      >
        <ArrowUpDown className="h-3.5 w-3.5 shrink-0" />
        <span>Unicode 180° Text Flipper</span>
      </div>

      <h1 className="text-[1.65rem] sm:text-5xl xl:text-[3.4rem] font-display font-semibold tracking-tight leading-[1.15] sm:leading-[1.08] text-slate-900 text-balance">
        Upside Down Text <span style={{ color: ACCENT }}>Generator</span>
      </h1>

      <p className="text-sm sm:text-base md:text-lg text-slate-600 leading-relaxed max-w-xl">
        Flip standard words, numbers, and punctuation 180 degrees using plain
        Unicode characters. Copy crisp upside-down text that stays inverted
        across Instagram bios, Discord handles, trivia spoilers, and group
        chats.
      </p>

      <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-3 sm:pt-4 border-t border-slate-200/80 text-left">
        <div>
          <p className="text-base sm:text-2xl font-semibold text-slate-900 tabular-nums">
            78+
          </p>
          <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">Unicode glyph pairs</p>
        </div>
        <div>
          <p className="text-base sm:text-2xl font-semibold text-slate-900 tabular-nums">
            4 Modes
          </p>
          <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">Flip &amp; order rules</p>
        </div>
        <div>
          <p className="text-base sm:text-2xl font-semibold text-slate-900 tabular-nums">
            Instant
          </p>
          <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">
            Private &amp; browser-only
          </p>
        </div>
      </div>

      <p className="text-xs text-slate-500">
        Ready for Instagram · Discord · WhatsApp · TikTok · X
      </p>
    </div>
  );

  const howItWorksSection = (
    <section className="max-w-4xl mx-auto border-t border-slate-200 pt-10 space-y-5">
      <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold text-slate-900">
        Why Unicode Upside Down Text Works Everywhere
      </h2>
      <div className="space-y-4 text-slate-600 leading-relaxed">
        <p>
          Standard web tricks like CSS{" "}
          <code className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-800 text-sm">
            transform: rotate(180deg)
          </code>{" "}
          only spin pixels inside a single webpage—the instant you copy that
          text into WhatsApp, TikTok, or Discord, the formatting vanishes and
          the words snap upright again.
        </p>
        <p>
          Instead of styling pixels, our generator substitutes each character
          with a genuine Unicode code point drawn from Latin Extended, Phonetic
          Extensions, Canadian Syllabics, and Mathematical symbol blocks whose
          native shape happens to sit inverted. Because social networks,
          messaging apps, and game lobbies already support Unicode plain text,
          your upside-down text travels intact as real copy-pasteable
          characters.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Visual Flip + Reversal
            </p>
            <p className="text-sm text-slate-700">
              Input: <strong>Read me upside down!</strong>
            </p>
            <p className="text-sm font-semibold text-[#047857]">
              Output: ¡uʍop ǝpᴉsdn ǝɯ pɐǝᴚ
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Emoji &amp; BiDi Stability
            </p>
            <p className="text-sm text-slate-600">
              Splits text by full code points so compound emojis stay intact and
              avoids right-to-left glyphs that scramble punctuation order.
            </p>
          </div>
        </div>
      </div>
    </section>
  );

  const previewImageSection = (
    <section className="max-w-4xl mx-auto">
      <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-md bg-white">
        <Image
          src="/images/upside-down-text.webp"
          alt="Upside Down Text Generator — Flip text 180 degrees using Unicode characters"
          width={1024}
          height={572}
          className="w-full h-auto object-cover"
          priority={false}
          referrerPolicy="no-referrer"
        />
      </div>
    </section>
  );

  const useCasesSection = (
    <section className="max-w-4xl mx-auto border-t border-slate-200 pt-10 space-y-5">
      <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold text-slate-900">
        Creative Places to Use Inverted Text
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {[
          {
            title: "Trivia & Spoiler Answers",
            desc: "Hide quiz answers, movie endings, or riddle solutions at the bottom of a caption so friends have to flip their screen instead of getting spoiled at a glance.",
          },
          {
            title: "Memorable Social Bios",
            desc: "Pair a single inverted tagline inside your Instagram, TikTok, or X bio to break up visual monotony without relying on heavy decorative fonts.",
          },
          {
            title: "Discord & Gaming Handles",
            desc: "Stand out in server member lists or clan rosters with cleanly inverted letters that render reliably on desktop and mobile clients.",
          },
          {
            title: "Posters, Stickers & Print Clues",
            desc: "Drop ready-made 180-degree copy onto escape-room handouts, packaging Easter eggs, or event flyers without manually rotating text layers.",
          },
        ].map((card) => (
          <div
            key={card.title}
            className="rounded-xl p-5 border"
            style={{
              backgroundColor: "var(--soft-blue-bg)",
              borderColor: "var(--soft-blue-border)",
            }}
          >
            <h3 className="text-base font-semibold text-slate-900 mb-1.5">{card.title}</h3>
            <p className="text-sm text-slate-600 leading-relaxed">{card.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );

  return (
    <Layout>
      <StructuredData schema={faqSchema} />
      <StructuredData schema={appSchema} />

      <div className="space-y-12 pb-12">
        <UpsideDownWorkspace
          heroLeft={heroLeft}
          howItWorksSection={howItWorksSection}
          previewImageSection={previewImageSection}
          useCasesSection={useCasesSection}
        />

        {/* Comparison Table with Related Utilities */}
        <section className="max-w-4xl mx-auto border-t border-slate-200 pt-10 space-y-4">
          <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold text-slate-900">
            Upside Down vs Mirror vs Reverse Text
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Although these transformations sound alike, each alters letters on a
            different axis. Pick the right utility for your layout:
          </p>

          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full text-sm">
              <thead style={{ backgroundColor: ACCENT }}>
                <tr>
                  <th className="px-4 py-3 text-left text-white font-semibold">
                    Tool
                  </th>
                  <th className="px-4 py-3 text-left text-white font-semibold">
                    Axis / Effect
                  </th>
                  <th className="px-4 py-3 text-left text-white font-semibold">
                    Example (&quot;Hello&quot;)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr>
                  <td className="px-4 py-3 font-semibold text-slate-900">
                    Upside Down Text
                  </td>
                  <td className="px-4 py-3 text-slate-600">
                    180° vertical + order rotation
                  </td>
                  <td className="px-4 py-3 font-mono text-slate-800">ollǝH</td>
                </tr>
                <tr className="bg-slate-50/60">
                  <td className="px-4 py-3 font-medium">
                    <Link
                      href="/mirror-text-generator"
                      className="text-[#047857] hover:underline font-semibold"
                    >
                      Mirror Text Generator
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-slate-600">
                    Horizontal reflection (like reading in glass)
                  </td>
                  <td className="px-4 py-3 font-mono text-slate-800">ollɘH</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium">
                    <Link
                      href="/reverse-text"
                      className="text-[#047857] hover:underline font-semibold"
                    >
                      Reverse Text Generator
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-slate-600">
                    Character order backwards, upright glyphs
                  </td>
                  <td className="px-4 py-3 font-mono text-slate-800">olleH</td>
                </tr>
                <tr className="bg-slate-50/60">
                  <td className="px-4 py-3 font-medium">
                    <Link
                      href="/unicode-text-converter"
                      className="text-[#047857] hover:underline font-semibold"
                    >
                      Unicode Font Converter
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-slate-600">
                    Script, Fraktur, Double-Struck &amp; Bold styles
                  </td>
                  <td
                    className="px-4 py-3 text-slate-800 text-base"
                    style={{
                      fontFamily:
                        "var(--font-outfit), var(--font-noto-math), 'Cambria Math', 'Segoe UI Symbol', 'Apple Symbols', sans-serif",
                    }}
                  >
                    {"\u210B\u212F\u{1D4C1}\u{1D4C1}\u2134 / \u210C\u{1D522}\u{1D529}\u{1D529}\u{1D52C} / \u210D\u{1D556}\u{1D55D}\u{1D55D}\u{1D560}"}
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-medium">
                    <Link
                      href="/"
                      className="text-[#047857] hover:underline font-semibold"
                    >
                      Invisible Text Generator
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-slate-600">
                    Blank Unicode characters for empty names &amp; spacing
                  </td>
                  <td className="px-4 py-3 font-mono text-slate-500">
                    [ U+3164 ]
                  </td>
                </tr>
                <tr className="bg-slate-50/60">
                  <td className="px-4 py-3 font-medium">
                    <Link
                      href="/text-repeater"
                      className="text-[#047857] hover:underline font-semibold"
                    >
                      Text Repeater (100K)
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-slate-600">
                    Duplicate any word or phrase up to 100,000 times
                  </td>
                  <td className="px-4 py-3 font-mono text-slate-800">
                    Hello Hello Hello
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* FAQs */}
        <section className="max-w-4xl mx-auto border-t border-slate-200 pt-10 space-y-4">
          <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold text-slate-900">
            Frequently Asked Questions
          </h2>
          <FaqAccordion items={FAQS} defaultOpen={0} />
        </section>
      </div>
    </Layout>
  );
}
