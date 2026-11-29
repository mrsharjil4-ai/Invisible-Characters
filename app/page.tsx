import { Layout } from "@/components/Layout";
import { StructuredData } from "@/components/StructuredData";
import { FaqAccordion } from "@/components/FaqAccordion";
import {
  BlankSpaceTester,
  InvisibleCharCards,
  InvisibleGeneratorCard,
} from "@/components/tools/InvisibleTextClient";
import { UnicodeTable } from "@/components/UnicodeTable";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  AlignVerticalSpaceAround,
  ArrowLeftRight,
  ArrowUpDown,
  EyeOff,
  Flame,
  Gamepad2,
  Hash,
  Instagram,
  MessageCircle,
  MessageSquare,
  Music,
  RefreshCw,
  Repeat,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const featuredImage = { src: "/images/invisible-text.webp" };
const howToUseImage = { src: "/images/invisible-character.webp" };

const ACCENT = "#00a884";
const homeFaqs = [
  {
    q: "What Are Some Examples Of Invisible Text?",
    a: "Invisible text uses special hidden characters that you cannot see. Examples include Zero Width Space, Zero Width Joiner, and Zero Width Non-Joiner. They look empty but are real characters.",
  },
  {
    q: "How To Write Invisible Text?",
    a: "You cannot type invisible text with a normal keyboard. Use this tool: select your platform, choose the number of characters, click Generate Invisible Text, then copy and paste the result.",
  },
  {
    q: "How Does Invisible Text Work?",
    a: "Invisible text uses special Unicode characters. They do not appear on the screen but are still counted as text by apps, so the message looks empty but is not actually empty.",
  },
  {
    q: "How To Write Invisible Text On WhatsApp?",
    a: "WhatsApp does not allow empty messages. Select WhatsApp in Platform Mode, generate invisible text, copy it, paste it into WhatsApp, and send it. The message will look blank.",
  },
  {
    q: "How To Write An Invisible Message?",
    a: "Generate invisible text using the tool, copy it, and paste it into a chat or comment. It will appear empty to others.",
  },
  {
    q: "How To Send Invisible Text?",
    a: "Open the tool, choose the number of characters, click Generate Invisible Text, copy it, and paste it into any app to send.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: homeFaqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const appSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Invisible Text & Blank Space Generator",
  url: "https://invisiblecharacters.io/",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  description:
    "Free online invisible text and blank Unicode space generator for WhatsApp, Discord, Instagram, and Free Fire nicknames.",
};

const features = [
  {
    title: "100% Free Forever",
    description:
      "There is no need to pay any money, sign-up, or registration to use this tool. It is completely free.",
    bg: "var(--soft-blue-bg)",
    border: "var(--soft-blue-border)",
  },
  {
    title: "True Unicode Characters",
    description:
      "Generates real Hangul Filler (U+3164) invisible characters that work consistently across platforms.",
    bg: "var(--soft-blue-bg)",
    border: "var(--soft-blue-border)",
  },
  {
    title: "Customizable Length",
    description:
      "Generate anywhere from 1 to 5000 invisible characters to fit any need or platform limit.",
    bg: "var(--soft-blue-bg)",
    border: "var(--soft-blue-border)",
  },
  {
    title: "One-Click Copy",
    description:
      "Copy your invisible text to the clipboard instantly with a single click — ready to paste anywhere.",
    bg: "var(--soft-blue-bg)",
    border: "var(--soft-blue-border)",
  },
  {
    title: "Universal Compatibility",
    description:
      "Works perfectly on WhatsApp, Instagram, Snapchat, Twitter/X, Discord, and most mobile games.",
    bg: "var(--soft-blue-bg)",
    border: "var(--soft-blue-border)",
  },
  {
    title: "Private & Lightning Fast",
    description:
      "Results are generated instantly with no page reload, and no data is ever stored or tracked.",
    bg: "var(--soft-blue-bg)",
    border: "var(--soft-blue-border)",
  },
];

export default function Home() {
  return (
    <Layout>
      <StructuredData schema={faqSchema} />
      <StructuredData schema={appSchema} />
      <div className="space-y-4">
        {/* Hero + Generator */}
        <div className="py-3 sm:py-6 md:py-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-10 lg:gap-14 items-center">
            {/* Left: Hero Text */}
            <div className="space-y-3 sm:space-y-5 text-left">
              <div className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 py-1 sm:px-4 sm:py-1.5 rounded-full bg-primary/10 text-primary text-[11px] sm:text-sm font-medium border border-primary/20 leading-tight max-w-full">
                <EyeOff className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
                <span>The original invisible text tool. Works in your browser.</span>
              </div>

              <h1 className="text-[1.65rem] sm:text-4xl md:text-5xl lg:text-6xl font-display font-semibold tracking-tight leading-[1.2] sm:leading-tight">
                Generate <span className="text-gradient">Invisible Text</span>{" "}
                For Any Platform
              </h1>

              <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl">
                Create hidden Unicode characters instantly. Perfect for sending
                blank messages on WhatsApp, adding space to Instagram bios,
                or hiding your username in games.
              </p>

              <p className="text-xs sm:text-base text-muted-foreground">
                We&apos;ve generated{" "}
                <span className="font-semibold" style={{ color: ACCENT }}>
                  2,847,391
                </span>{" "}
                invisible characters with a total count of{" "}
                <span className="font-semibold" style={{ color: ACCENT }}>
                  14.2 million
                </span>.
              </p>
            </div>

            {/* Right: Generator */}
            <div>
              <InvisibleGeneratorCard />
            </div>
          </div>
        </div>

        {/* Ready-Made Invisible Text Cards */}
        <div className="max-w-6xl mx-auto py-8 border-t border-border">
          <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold mb-2">
            Use These Invisible Characters According To Your Needs
          </h2>
          <p className="text-muted-foreground mb-8 leading-relaxed">
            Pick any invisible character below and copy it instantly — no
            generation needed.
          </p>
          <InvisibleCharCards />
        </div>

        {/* Test Area */}
        <div className="max-w-6xl mx-auto py-8 border-t border-border">
          <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold mb-4">
            Blank Space Tester & Validator
          </h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            Paste invisible text below to check how it appears. This helps you
            verify whether the text is truly hidden or still visible on your
            device.
          </p>

          <BlankSpaceTester />
        </div>

        {/* What Is Invisible Text Section */}
        <div className="max-w-4xl mx-auto py-8 border-t border-border">
          <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold mb-6">
            What Is Invisible Text?
          </h2>
          <Image
            src={featuredImage.src}
            alt="Invisible Text and Blank Space — Create and Send Blank Messages and Hidden Names Like a Pro"
            width={1024}
            height={572}
            className="w-full h-auto rounded-2xl shadow-lg border border-border mb-6"
            referrerPolicy="no-referrer"
          />
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              Invisible text refers to characters that exist in a digital
              message or field but cannot be seen by the naked eye. These are
              not simply blank spaces — they are special Unicode characters that
              take up space and are recognized by computers and apps, yet render
              as completely transparent to anyone reading the message.
            </p>
            <p>
              The most commonly used invisible character is the{" "}
              <strong className="text-foreground">
                Hangul Filler (U+3164)
              </strong>
              , a Unicode character originally designed as a placeholder in
              Korean typography. When used in a text field, it looks like a
              blank space — no dots, no dashes, and no other visible symbols —
              but it is actually a perfectly valid character that passes most
              text validation checks with ease. That’s why it is considered a
              great choice for use in WhatsApp, Instagram, Discord, Free Fire,
              PUBG and various other apps and games.
            </p>
            <p>
              Other invisible Unicode characters include the Zero Width Space
              (U+200B), Zero Width Non-Joiner (U+200C), and the Braille Pattern
              Blank (U+2800), each with slightly different behaviors across
              platforms. Our generator focuses on the Hangul Filler because it
              offers the broadest compatibility and most reliable invisibility
              across modern apps and devices.
            </p>
            <p>
              Invisible text has many legitimate and creative uses: bypassing
              character minimums, creating blank usernames in games, formatting
              social media bios with clean spacing, sending surprise blank
              messages, or even watermarking digital text with hidden
              identifiers. Whatever your use case, this tool makes generating
              invisible text fast, easy, and free.
            </p>
          </div>
        </div>

        {/* Use Cases Section */}
        <div className="max-w-6xl mx-auto py-12 border-t border-border">
          <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold text-center mb-10">
            Where Do We Use Invisible Text And Blank Spaces?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Link href="/free-fire-text">
              <FFToolCard />
            </Link>
            <UseCaseCard
              icon={<Instagram className="h-8 w-8 text-pink-500" />}
              title="Instagram Bio"
              description="Add clean line breaks and spacing to your bio without using dots or awkward characters."
            />
            <UseCaseCard
              icon={<Gamepad2 className="h-8 w-8 text-purple-500" />}
              title="Gaming Names"
              description="Hide your identity in Among Us, PUBG, Free Fire and other supported games with an invisible name."
            />
            <UseCaseCard
              icon={<MessageCircle className="h-8 w-8 text-green-500" />}
              title="WhatsApp"
              description="Send blank messages or create invisible status updates to surprise your friends."
            />
            <UseCaseCard
              icon={<MessageSquare className="h-8 w-8 text-indigo-500" />}
              title="Discord"
              description="Create clean channel names, invisible roles, or blank messages in your server."
            />
            <UseCaseCard
              icon={<Music className="h-8 w-8 text-black dark:text-white" />}
              title="TikTok"
              description="Add invisible spaces to your TikTok captions and comments for a cleaner look."
            />
          </div>
        </div>

        {/* Unicode Table Section */}
        <div className="max-w-[70rem] mx-auto py-8 border-t border-border">
          <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold mb-3">
            Types Of Unicode Invisible Characters
          </h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            There are dozens of Unicode characters that render as invisible or
            blank across different platforms. Below is a complete reference
            table. Click any row in the{" "}
            <strong className="text-foreground">Example</strong> column to
            instantly copy that character to your clipboard.
          </p>
          <UnicodeTable />
        </div>

        {/* Key Features Section */}
        <div className="max-w-5xl mx-auto py-8 border-t border-border">
          <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold mb-6">
            Key Features Of Blank Text Generator
          </h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            Our invisible text generator is built to be simple, reliable, and
            accessible for everyone. Here is what sets it apart:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {features.map((feature, index) => (
              <div
                key={index}
                className="rounded-xl p-5 border transition-shadow duration-300 hover:shadow-sm"
                style={{
                  backgroundColor: feature.bg,
                  borderColor: feature.border,
                }}
              >
                <h3 className="text-base font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* How To Use Section */}
        <div className="max-w-6xl mx-auto py-8 border-t border-border">
          <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold mb-6">
            How To Use InvisibleCharacters.io?
          </h2>
          <p className="text-muted-foreground mb-8 leading-relaxed">
            Using our invisible text generator is straightforward. Follow these
            four simple steps to create and use your invisible characters
            wherever you need them:
          </p>
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
            {/* Steps - Left side on desktop, top on mobile */}
            <div className="flex-1 space-y-6">
              <HowToStep
                number={1}
                title="Set Your Character Count"
                description='Use the number input at the top of the generator to choose how many invisible characters you want. Click the "+" button to increase the count or the "−" button to decrease it. You can also type a number directly into the field. The minimum is 1 and the maximum is 5000 characters.'
              />
              <HowToStep
                number={2}
                title='Click "Generate"'
                description="Once you have set your desired length, press the Generate button. The tool will instantly create a string of invisible Unicode characters (Hangul Filler U+3164) and display them in the output box. The output box will show the character count to confirm your text has been generated."
              />
              <HowToStep
                number={3}
                title="Copy the Invisible Text"
                description={
                  'Click the "Copy to Clipboard" button below the output box. The invisible characters will be copied silently — you won\'t see anything on your clipboard, but the characters are there and ready to be pasted.'
                }
              />
              <HowToStep
                number={4}
                title="Paste and Use"
                description="Go to the app, game, or platform where you want to use the invisible text and paste it (Ctrl+V on desktop, long-press and Paste on mobile). The field will appear empty to others, but your invisible characters will be present. This works on WhatsApp, Instagram, Twitter/X, Discord, PUBG, Free Fire, and many other platforms."
              />
            </div>

            {/* Image - Right side on desktop, bottom on mobile */}
            <div className="flex-1 flex items-center justify-center min-h-96 md:min-h-full">
              <Image
                src={howToUseImage.src}
                alt="How to use invisible text generator - Step by step guide"
                width={687}
                height={1024}
                className="w-117 h-auto object-contain rounded-2xl shadow-lg border border-border"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="max-w-4xl mx-auto py-12 border-t border-border">
          <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold text-center mb-8">
            Frequently Asked Questions
          </h2>
          <FaqAccordion items={homeFaqs} testIdPrefix="faq-toggle-home" />
        </div>

        {/* Related Text Tools Section */}
        <div className="max-w-6xl mx-auto py-12 border-t border-border">
          <h2 className="text-[1.55rem] sm:text-3xl font-display font-semibold text-center mb-8">
            Related Text Tools
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <RelatedToolCard
              href="/"
              icon={<EyeOff className="h-6 w-6" style={{ color: ACCENT }} />}
              title="Invisible Text"
              description="Generate invisible Unicode characters instantly."
              accent={ACCENT}
            />
            <RelatedToolCard
              href="/free-fire-text"
              icon={<Flame className="h-6 w-6 text-orange-500" />}
              title="FF Invisible Text"
              description="Create blank nicknames for Free Fire gameplay."
              accent="#f97316"
            />
            <RelatedToolCard
              href="/reverse-text"
              icon={<ArrowLeftRight className="h-6 w-6 text-purple-500" />}
              title="Reverse Text"
              description="Flip and mirror any text string instantly."
              accent="#a855f7"
            />
            <RelatedToolCard
              href="/mirror-text-generator"
              icon={<RefreshCw className="h-6 w-6 text-teal-500" />}
              title="Mirror Text"
              description="Create flipped and mirrored text using Unicode alternatives."
              accent="#06b6d4"
            />
            <RelatedToolCard
              href="/upside-down-text"
              icon={<ArrowUpDown className="h-6 w-6 text-emerald-600" />}
              title="Upside Down Text"
              description="Flip letters, numbers, and punctuation 180° vertically."
              accent="#00a884"
            />
            <RelatedToolCard
              href="/text-repeater"
              icon={<Repeat className="h-6 w-6 text-teal-600" />}
              title="Text Repeater"
              description="Duplicate any word, emoji, or line up to 100,000 times."
              accent="#0d9488"
            />
            <RelatedToolCard
              href="/unicode-text-converter"
              icon={<Hash className="h-6 w-6 text-blue-500" />}
              title="Unicode Converter"
              description="Convert text to or from Unicode code points or vice versa."
              accent="#3b82f6"
            />
            <RelatedToolCard
              href="/text-spacer"
              icon={
                <AlignVerticalSpaceAround className="h-6 w-6 text-emerald-500" />
              }
              title="TextSpacer"
              description="Add wide spaces or dots between your text characters."
              accent="#10b981"
            />
          </div>
        </div>
      </div>
    </Layout>
  );
}

function FFToolCard() {
  return (
    <Card className="border-transparent shadow-md bg-white cursor-pointer group h-full">
      <CardContent className="pt-6">
        <div className="mb-4 bg-orange-100 p-3 rounded-xl w-fit">
          <Flame className="h-8 w-8 text-orange-500" />
        </div>
        <h3 className="text-lg sm:text-xl font-semibold mb-2 font-display">
          FF Invisible Text
        </h3>
        <p className="text-muted-foreground">
          Create invisible nicknames for Free Fire using Hangul Filler or
          Braille Blank characters.
        </p>
      </CardContent>
    </Card>
  );
}

function UseCaseCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <Card className="border-transparent shadow-md bg-white">
      <CardContent className="pt-6">
        <div className="mb-4 bg-secondary/50 p-3 rounded-xl w-fit">{icon}</div>
        <h3 className="text-lg sm:text-xl font-semibold mb-2 font-display">{title}</h3>
        <p className="text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}

function HowToStep({
  number,
  title,
  description,
}: {
  number: number;
  title: string;
  description: string;
}) {
  return (
    <div className="flex gap-5">
      <div
        className="flex-shrink-0 w-10 h-10 rounded-full text-white flex items-center justify-center font-semibold text-lg"
        style={{ backgroundColor: ACCENT }}
      >
        {number}
      </div>
      <div className="space-y-1 pt-1">
        <h3 className="text-base sm:text-lg font-semibold">{title}</h3>
        <p className="text-muted-foreground leading-relaxed">{description}</p>
      </div>
    </div>
  );
}

function RelatedToolCard({
  href,
  icon,
  title,
  description,
  accent,
}: {
  href: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  accent: string;
}) {
  return (
    <Link href={href}>
      <Card
        className="cursor-pointer h-full"
        style={{ borderColor: `${accent}40` }}
      >
        <CardHeader className="p-5">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
            style={{ backgroundColor: `${accent}15` }}
          >
            {icon}
          </div>
          <CardTitle className="text-sm font-semibold" style={{ color: accent }}>
            {title}
          </CardTitle>
          <CardDescription className="text-xs leading-relaxed">
            {description}
          </CardDescription>
        </CardHeader>
      </Card>
    </Link>
  );
}
