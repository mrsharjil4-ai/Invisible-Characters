import Link from "next/link";
import { Layout } from "@/components/Layout";
import { StructuredData } from "@/components/StructuredData";
import { FaqAccordion } from "@/components/FaqAccordion";
import { TextRepeaterWorkspace } from "@/components/tools/TextRepeaterClient";
import { Repeat } from "lucide-react";

const ACCENT = "#00a884";

const FAQS = [
  {
    q: "Can this Text Repeater genuinely duplicate up to 100,000 words without crashing my browser?",
    a: "Yes. When you set high repetition counts such as 50,000 or 100,000, the full string is assembled in memory in milliseconds, while the on-screen preview box renders the opening 30,000 characters so scrolling and typing stay responsive. Both Copy All and Download .TXT export every single repetition intact.",
  },
  {
    q: "Does repeating text 100k times send any data to a backend server?",
    a: "No. Everything runs locally inside your browser tab. Your words, test strings, and exported text files never leave your device or touch external storage.",
  },
  {
    q: "What is the fastest way to share or save 100,000 repeated words?",
    a: "Messaging apps like WhatsApp, Instagram, and Discord enforce strict per-message character limits (often 2,000 to 65,536 characters). For massive 50k–100k word blocks used in QA testing or document stress tests, click Download .TXT to save a clean plain-text file directly.",
  },
  {
    q: "Can I add line numbers or custom dividers like pipes and emojis between copies?",
    a: "Yes. Turn on the Numbered List toggle to prefix each item automatically (1., 2., 3., up to 100,000.), or pick the Custom separator tab to place pipes, hyphens, arrows, or emojis between repetitions.",
  },
  {
    q: "Why does the word count sometimes differ from my repetition count?",
    a: "If your input contains a single word like 'Hello' repeated 10,000 times, you get 10,000 words. If your input is a two-word phrase like 'Hello World' repeated 50,000 times with a space or new line, the output naturally contains 100,000 words.",
  },
  {
    q: "Can I repeat emojis or invisible blank characters as well?",
    a: "Yes. Because the repeater preserves full UTF-16/Unicode sequences, compound emojis, accented characters, and blank Unicode spacers duplicate cleanly without breaking into empty boxes.",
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
  name: "Text Repeater — 100K Word & Text Duplicator",
  url: "https://invisiblecharacters.io/text-repeater",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  description:
    "Free browser-based text repeater capable of duplicating words, lines, emojis, and numbered strings up to 100,000 times with instant clipboard copy and .txt export.",
};

export default function TextRepeaterPage() {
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
        <Repeat className="h-3.5 w-3.5 shrink-0" />
        <span>High-Speed 100K Text Multiplier</span>
      </div>

      <h1 className="text-[1.65rem] sm:text-5xl xl:text-[3.4rem] font-display font-semibold tracking-tight leading-[1.15] sm:leading-[1.08] text-slate-900 text-balance">
        Text Repeater <span style={{ color: ACCENT }}>100K Generator</span>
      </h1>

      <p className="text-sm sm:text-base md:text-lg text-slate-600 leading-relaxed max-w-xl">
        Duplicate any word, phrase, emoji, or test string up to{" "}
        <strong className="text-slate-900">100,000 times</strong> in a single
        click. Format output with line breaks, spaces, automatic numbering, or
        custom dividers—then copy or download as a clean text file.
      </p>

      <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-3 sm:pt-4 border-t border-slate-200/80 text-left">
        <div>
          <p className="text-base sm:text-2xl font-semibold text-slate-900 tabular-nums">
            100,000×
          </p>
          <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">Max repetitions</p>
        </div>
        <div>
          <p className="text-base sm:text-2xl font-semibold text-slate-900 tabular-nums">
            5 Modes
          </p>
          <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">Custom separators</p>
        </div>
        <div>
          <p className="text-base sm:text-2xl font-semibold text-slate-900 tabular-nums">
            Instant
          </p>
          <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">Copy &amp; .TXT export</p>
        </div>
      </div>

      <p className="text-xs text-slate-500">
        Built for WhatsApp · Discord · QA Stress Tests · List Formatting
      </p>
    </div>
  );

  const howItWorksSection = (
    <section className="max-w-4xl mx-auto border-t border-slate-200 pt-10 space-y-5">
      <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold text-slate-900">
        How Browser-Based 100K Text Repetition Works
      </h2>
      <div className="space-y-4 text-slate-600 leading-relaxed">
        <p>
          Most basic text duplicators lock up the moment you ask for 10,000
          lines because they dump millions of characters directly into an
          editable textarea DOM node. Our Text Repeater avoids browser lag by
          separating instant in-memory string assembly from a lightweight
          preview window: your full output—even at{" "}
          <strong className="text-slate-900">100,000 repetitions</strong>—is
          always held ready for one-click clipboard copying or{" "}
          <code className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-800 text-sm">
            .txt
          </code>{" "}
          export.
        </p>
        <p>
          You can duplicate visible phrases, emojis, numbered lists, or even
          hidden blank characters. For example, if you want to create an
          extra-tall invisible message or multi-line blank bio padding, grab a
          clean Hangul Filler character from our{" "}
          <Link href="/" className="text-[#047857] hover:underline font-semibold">
            Invisible Text Generator
          </Link>{" "}
          and repeat it 50 or 500 times with the New Line separator.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              100K Word Generation
            </p>
            <p className="text-sm text-slate-600">
              Select the <strong>100k</strong> preset with <strong>Space</strong>{" "}
              separator to generate an instant 100,000-word dummy text payload
              for editor benchmarks, layout stress tests, or database seed
              files.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Zero Server Latency
            </p>
            <p className="text-sm text-slate-600">
              Every repetition executes natively inside your device memory using
              optimized string multiplication—no upload wait, no rate limits,
              and complete privacy.
            </p>
          </div>
        </div>
      </div>
    </section>
  );

  return (
    <Layout>
      <StructuredData schema={faqSchema} />
      <StructuredData schema={appSchema} />

      <div className="space-y-12 pb-12">
        <TextRepeaterWorkspace
          heroLeft={heroLeft}
          howItWorksSection={howItWorksSection}
        />

        {/* MID AUTHORITY INTERLINK (#2): Practical Use Cases + Upside Down Text Link */}
        <section className="max-w-4xl mx-auto border-t border-slate-200 pt-10 space-y-5">
          <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold text-slate-900">
            Practical Ways Developers, Writers &amp; Creators Use Repeated Text
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                title: "Software QA & UI Overflow Testing",
                desc: "Verify how cards, search bars, databases, and mobile layouts behave under 1,000-word or 100,000-character payloads without typing filler text manually.",
              },
              {
                title: "Creative Social & Chat Formatting",
                desc: "Send lighthearted apology streaks, birthday cheers, or rhythmic emoji patterns in WhatsApp, Telegram, and Discord group threads.",
              },
              {
                title: "Flipped & Stylized Multi-Line Borders",
                desc: (
                  <>
                    Invert a short motto or divider first in our{" "}
                    <Link
                      href="/upside-down-text"
                      className="text-[#047857] hover:underline font-semibold"
                    >
                      Upside Down Text Generator
                    </Link>
                    , then paste it here to repeat the rotated line evenly across
                    profile banners and notes.
                  </>
                ),
              },
              {
                title: "Mock CSVs & Numbered Placeholders",
                desc: "Toggle automatic numbering with Comma or New Line separators to spin up numbered test rows, placeholder arrays, or checklist templates in seconds.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl p-5 border"
                style={{
                  backgroundColor: "var(--soft-blue-bg)",
                  borderColor: "var(--soft-blue-border)",
                }}
              >
                <h3 className="text-base font-semibold text-slate-900 mb-1.5">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Platform Character Limits Guide */}
        <section className="max-w-4xl mx-auto border-t border-slate-200 pt-10 space-y-4">
          <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold text-slate-900">
            Platform Character Limits to Keep in Mind
          </h2>
          <p className="text-slate-600 leading-relaxed">
            While this tool comfortably produces 100,000 repetitions, social and
            chat apps enforce their own paste caps. Match your repeat count to
            the destination platform:
          </p>

          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full text-sm">
              <thead style={{ backgroundColor: ACCENT }}>
                <tr>
                  <th className="px-4 py-3 text-left text-white font-semibold">
                    Platform / Target
                  </th>
                  <th className="px-4 py-3 text-left text-white font-semibold">
                    Practical Paste Limit
                  </th>
                  <th className="px-4 py-3 text-left text-white font-semibold">
                    Recommended Export
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 tabular-nums">
                <tr>
                  <td className="px-4 py-3 font-semibold text-slate-900">
                    Instagram Bio / Caption
                  </td>
                  <td className="px-4 py-3 text-slate-600">
                    150 chars (bio) · 2,200 chars (caption)
                  </td>
                  <td className="px-4 py-3 text-slate-600">
                    Copy All Text (5–50×)
                  </td>
                </tr>
                <tr className="bg-slate-50/60">
                  <td className="px-4 py-3 font-semibold text-slate-900">
                    Discord Message
                  </td>
                  <td className="px-4 py-3 text-slate-600">
                    2,000 chars (4,000 with Nitro)
                  </td>
                  <td className="px-4 py-3 text-slate-600">
                    Copy All Text (10–250×)
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-slate-900">
                    WhatsApp Message
                  </td>
                  <td className="px-4 py-3 text-slate-600">
                    ~65,536 chars per message
                  </td>
                  <td className="px-4 py-3 text-slate-600">
                    Copy All Text (up to 5,000×)
                  </td>
                </tr>
                <tr className="bg-slate-50/60">
                  <td className="px-4 py-3 font-semibold text-slate-900">
                    QA Tests, Docs &amp; Large Datasets
                  </td>
                  <td className="px-4 py-3 text-slate-600">
                    10,000 – 100,000+ words
                  </td>
                  <td className="px-4 py-3 text-slate-600">
                    Download .TXT (up to 100k×)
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

        {/* BOTTOM AUTHORITY INTERLINK (#3): Natural link to Text Spacer */}
        <section className="max-w-4xl mx-auto border-t border-slate-200 pt-10 space-y-4">
          <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold text-slate-900">
            Final Formatting Tips Before You Paste
          </h2>
          <div className="space-y-3 text-slate-600 leading-relaxed">
            <p>
              Keep repetition counts respectful inside public comment sections so
              threads remain easy to read, and use the{" "}
              <strong className="text-slate-900">Download .TXT</strong> button
              whenever you need 10,000 to 100,000 repeated lines for development
              or offline documents.
            </p>
            <p>
              If you are preparing stacked social captions or Instagram bios and
              notice the platform stripping away blank lines between your
              repeated paragraphs, run your draft through our{" "}
              <Link
                href="/text-spacer"
                className="text-[#047857] hover:underline font-semibold"
              >
                Text Spacer
              </Link>{" "}
              tool right after copying so every line break stays locked in place.
            </p>
          </div>
        </section>
      </div>
    </Layout>
  );
}
