export interface UnicodeFAQ {
  question: string;
  answer: string;
}

export interface UnicodeCharPageData {
  slug: string;
  codePoint: string;
  name: string;
  shortTitle: string;
  char: string;
  widthLabel: string;
  widthRatio: string;
  unicodeBlock: string;
  category: string;
  htmlDecimal: string;
  htmlNamed: string;
  cssEscape: string;
  jsEscape: string;
  utf8Hex: string;
  utf16Hex: string;
  urlEncoded: string;
  metaTitle: string;
  metaDescription: string;
  heroSummary: string;
  overview: string[];
  comparisonNote: string;
  useCases: {
    title: string;
    description: string;
  }[];
  compatibility: {
    platform: string;
    status: "Supported" | "Partial" | "Stripped";
    note: string;
  }[];
  relatedBlog?: {
    slug: string;
    title: string;
    description: string;
  };
  faqs: UnicodeFAQ[];
}

export const UNICODE_PAGES_DATA: Record<string, UnicodeCharPageData> = {
  space: {
    slug: "space",
    codePoint: "U+0020",
    name: "Space",
    shortTitle: "U+0020 Space Character",
    char: " ",
    widthLabel: "Standard Word Space (~0.25 em)",
    widthRatio: "Varies by font (~1/4 em)",
    unicodeBlock: "Basic Latin",
    category: "Separator, Space (Zs)",
    htmlDecimal: "&#32;",
    htmlNamed: "None (standard space)",
    cssEscape: "\\0020",
    jsEscape: "\\u0020",
    utf8Hex: "0x20",
    utf16Hex: "0x0020",
    urlEncoded: "%20 (or + in query forms)",
    metaTitle: "U+0020 Space Unicode Character — Copy, HTML & CSS Guide",
    metaDescription:
      "Copy the standard Unicode Space (U+0020) character with one click. View HTML &#32;, UTF-8 0x20, CSS escape, comparison with NBSP & invisible fillers, and FAQs.",
    heroSummary:
      "The universal ASCII and Unicode whitespace separator used between words in virtually every digital document, programming language, and interface.",
    overview: [
      "U+0020 (Space) is the foundational whitespace character inherited from ASCII code 32 (decimal) and 0x20 (hexadecimal). Whenever you press the spacebar on a keyboard, your system inserts U+0020.",
      "Unlike specialized blank characters such as Hangul Filler (U+3164) or No-Break Space (U+00A0), HTML browsers collapse consecutive U+0020 spaces into a single visible gap, and messaging apps like WhatsApp or Free Fire trim trailing or standalone U+0020 spaces automatically.",
    ],
    comparisonNote:
      "Standard U+0020 allows line wrapping and collapses in HTML. If you need to keep words together on one line, use U+00A0 (No-Break Space). If you want to send an empty message or set a blank gaming name, use Hangul Filler (U+3164) from our main generator.",
    useCases: [
      {
        title: "Word Separation & Plain Text",
        description:
          "Separates words in documents, code editors, Markdown files, and JSON payloads with predictable rendering across every font.",
      },
      {
        title: "URL & Query String Encoding",
        description:
          "Encodes as %20 in standard URL paths or + inside application/x-www-form-urlencoded forms.",
      },
      {
        title: "Code Indentation & Delimiting",
        description:
          "Used universally in programming languages (Python, JavaScript, HTML, CSS) for syntax tokens and soft indentation.",
      },
      {
        title: "When to Replace U+0020",
        description:
          "Swap to U+00A0, U+2002 (En Space), or U+3164 whenever an app trims leading spaces or breaks numbers and units across lines.",
      },
    ],
    compatibility: [
      {
        platform: "HTML / Web Browsers",
        status: "Supported",
        note: "Renders normally, though multiple spaces collapse unless CSS white-space: pre is applied.",
      },
      {
        platform: "WhatsApp / Instagram",
        status: "Stripped",
        note: "Standalone or trailing U+0020 messages cannot be sent; platforms trim empty spaces.",
      },
      {
        platform: "Free Fire / Gaming IDs",
        status: "Stripped",
        note: "Most games reject or strip U+0020 in nicknames; use U+3164 (Hangul Filler) instead.",
      },
      {
        platform: "Programming & APIs",
        status: "Supported",
        note: "Native ASCII 0x20 token recognized by every parser and terminal.",
      },
    ],
    relatedBlog: {
      slug: "u-0020-unicode-character-space-guide",
      title: "U+0020 Unicode Character Guide: Everything About the Standard Space",
      description:
        "Deep dive into ASCII 32, HTML collapsing behavior, URL encoding, and when to switch to fixed-width Unicode spaces.",
    },
    faqs: [
      {
        question: "Why can't I send a blank WhatsApp message using U+0020?",
        answer:
          "WhatsApp, Discord, and Instagram automatically trim regular U+0020 spaces before sending. To send an empty message, use a non-whitespace invisible character such as Hangul Filler (U+3164) or Braille Pattern Blank (U+2800) from our Invisible Text Generator.",
      },
      {
        question: "How do I write U+0020 in HTML and CSS?",
        answer:
          "In HTML you can press spacebar or write &#32; (decimal) / &#x20; (hex). In CSS content properties, write content: '\\0020';.",
      },
      {
        question: "What is the difference between U+0020 and U+00A0?",
        answer:
          "U+0020 allows lines to wrap between words and collapses repeated spaces in HTML, whereas U+00A0 (No-Break Space) prevents automatic line breaks and preserves consecutive spaces.",
      },
    ],
  },
  "no-break-space": {
    slug: "no-break-space",
    codePoint: "U+00A0",
    name: "No-Break Space",
    shortTitle: "U+00A0 No-Break Space (NBSP)",
    char: "\u00A0",
    widthLabel: "Same width as U+0020 (Non-breaking)",
    widthRatio: "~0.25 em (Font-dependent)",
    unicodeBlock: "Latin-1 Supplement",
    category: "Separator, Space (Zs)",
    htmlDecimal: "&#160;",
    htmlNamed: "&nbsp;",
    cssEscape: "\\00A0",
    jsEscape: "\\u00A0",
    utf8Hex: "0xC2 0xA0",
    utf16Hex: "0x00A0",
    urlEncoded: "%C2%A0",
    metaTitle: "U+00A0 No-Break Space (&nbsp;) — Copy, HTML & Usage Guide",
    metaDescription:
      "Copy U+00A0 No-Break Space (&nbsp;) with one click. Prevent awkward line breaks, preserve spacing in HTML, and view UTF-8, CSS & JS codes.",
    heroSummary:
      "A non-breaking whitespace character (&nbsp;) that prevents automatic line wrapping at its position and stops HTML browsers from collapsing spaces.",
    overview: [
      "U+00A0 (No-Break Space, commonly written in HTML as &nbsp;) looks visually identical to the standard U+0020 Space, but tells layout engines and word processors never to break a line between the words on either side.",
      "Web developers also rely on &nbsp; when they need multiple consecutive spaces inside HTML without CSS white-space overrides, while typographers use it between numbers and units (such as '100 kg' or '10 AM').",
    ],
    comparisonNote:
      "Unlike U+0020, U+00A0 glues adjacent words onto the same line and resists HTML whitespace collapsing. For narrower non-breaking typography (such as French punctuation), use U+202F (Narrow No-Break Space).",
    useCases: [
      {
        title: "Keep Numbers & Units Together",
        description:
          "Prevents '25' and 'MB' or '12' and 'PM' from splitting across two lines on narrow mobile screens.",
      },
      {
        title: "Multi-Space HTML Formatting",
        description:
          "Browsers do not collapse &nbsp; entities, letting you force intentional horizontal spacing inside HTML markup.",
      },
      {
        title: "Brand Names & Titles",
        description:
          "Keeps proper nouns like 'Mr. Smith' or 'Version 2.0' unbroken across responsive text blocks.",
      },
      {
        title: "Preventing Empty Table Cells from Collapsing",
        description:
          "Legacy email templates and HTML tables use &nbsp; inside empty <td> cells so borders and cell heights render reliably.",
      },
    ],
    compatibility: [
      {
        platform: "HTML / Email Clients",
        status: "Supported",
        note: "Universal support via &nbsp; or &#160; across modern browsers and email engines.",
      },
      {
        platform: "Microsoft Word / Google Docs",
        status: "Supported",
        note: "Inserted via Ctrl+Shift+Space (Windows) or Option+Space (macOS).",
      },
      {
        platform: "Instagram / Social Bios",
        status: "Partial",
        note: "Often preserved between visible characters, though leading/trailing spaces may still be trimmed.",
      },
      {
        platform: "JSON / JavaScript Parsers",
        status: "Supported",
        note: "Note that U+00A0 is a distinct code point from U+0020, so strict string equality checks differ.",
      },
    ],
    relatedBlog: {
      slug: "u-00a0-unicode-character-non-breaking-space-guide",
      title: "U+00A0 Non-Breaking Space Guide: Keep Words & Units Together",
      description:
        "Learn typographic best practices for &nbsp;, keyboard shortcuts on Windows/Mac, and common debugging traps in code.",
    },
    faqs: [
      {
        question: "Why does JavaScript code fail when U+00A0 is pasted instead of a normal space?",
        answer:
          "Although U+00A0 looks identical to U+0020, compilers and JSON parsers only treat U+0020 as syntax whitespace in many contexts. Always replace accidental NBSP characters in source code.",
      },
      {
        question: "How do I type U+00A0 on Windows and Mac?",
        answer:
          "In Word on Windows press Ctrl+Shift+Space (or Alt+0160 on a numpad). On macOS press Option+Space in most text editors, or copy it directly from this page.",
      },
      {
        question: "Does HTML collapse multiple U+00A0 spaces?",
        answer:
          "No. Unlike regular U+0020 spaces, consecutive U+00A0 (&nbsp;) characters stay visible and do not collapse into a single space.",
      },
    ],
  },
  "en-quad": {
    slug: "en-quad",
    codePoint: "U+2000",
    name: "En Quad",
    shortTitle: "U+2000 En Quad Character",
    char: "\u2000",
    widthLabel: "1 En (Half an Em)",
    widthRatio: "0.5 em (Half font size)",
    unicodeBlock: "General Punctuation",
    category: "Separator, Space (Zs)",
    htmlDecimal: "&#8192;",
    htmlNamed: "None (use &#8192; or &#x2000;)",
    cssEscape: "\\2000",
    jsEscape: "\\u2000",
    utf8Hex: "0xE2 0x80 0x80",
    utf16Hex: "0x2000",
    urlEncoded: "%E2%80%80",
    metaTitle: "U+2000 En Quad Unicode Space — Copy, Width & HTML Code",
    metaDescription:
      "Copy U+2000 En Quad (&#8192;) invisible fixed-width space equal to 0.5 em. Compare En Quad vs En Space (U+2002) and copy UTF-8/CSS escapes.",
    heroSummary:
      "A fixed-width typographic space equal to one 'en' (half the width of the current font size), originating from metal-type printing spacing blocks.",
    overview: [
      "U+2000 (En Quad) occupies exactly 1 en (0.5 em) of horizontal space—half the width of an Em Quad (U+2001) and roughly twice as wide as a normal U+0020 word space.",
      "In Unicode normalization, U+2000 is canonically equivalent to U+2002 (En Space), meaning NFC/NFD normalization maps En Quad to En Space while keeping its 0.5 em width intact.",
    ],
    comparisonNote:
      "En Quad (U+2000) and En Space (U+2002) render at the same 1-en width in modern fonts, but U+2002 is preferred for general web markup (&ensp;) while U+2000 is retained for round-trip compatibility with legacy typesetting standards.",
    useCases: [
      {
        title: "Fixed-Width Text Alignment",
        description:
          "Creates consistent half-em spacing in plain text lists, headings, and tabular text without CSS.",
      },
      {
        title: "Bio & Caption Formatting",
        description:
          "Useful for spacing out aesthetic social media captions or centered titles when standard spaces collapse.",
      },
      {
        title: "Typography & Print Migration",
        description:
          "Preserves traditional en-quad spacing measurements imported from desktop publishing systems.",
      },
    ],
    compatibility: [
      {
        platform: "HTML / Modern Browsers",
        status: "Supported",
        note: "Renders reliably at 0.5 em across Chrome, Safari, Firefox, and Edge.",
      },
      {
        platform: "Instagram / TikTok Bios",
        status: "Supported",
        note: "Often preserved inside lines and spacing tricks when combined with Text Spacer.",
      },
      {
        platform: "Unicode Normalization (NFC)",
        status: "Partial",
        note: "Canonical decomposition converts U+2000 into U+2002 automatically in normalized strings.",
      },
    ],
    relatedBlog: {
      slug: "u-2000-unicode-character-en-quad-guide",
      title: "U+2000 En Quad Space Guide: Fixed-Width Typography Explained",
      description:
        "Understand how En Quad differs from U+0020 and U+2002, how Unicode normalization handles it, and practical copy-paste examples.",
    },
    faqs: [
      {
        question: "What is the difference between U+2000 En Quad and U+2002 En Space?",
        answer:
          "Visually both are 1 en (0.5 em) wide. Historically they came from different spacing standards, and Unicode defines U+2000 as canonically equivalent to U+2002.",
      },
      {
        question: "How wide is an En Quad compared to a normal space?",
        answer:
          "An En Quad is 0.5 em—typically around twice the width of a standard U+0020 word space, matching the width of a capital letter 'N' or a digit in many fonts.",
      },
      {
        question: "What is the HTML entity for En Quad?",
        answer:
          "En Quad does not have a named HTML entity; use &#8192; (decimal) or &#x2000; (hexadecimal).",
      },
    ],
  },
  "em-quad": {
    slug: "em-quad",
    codePoint: "U+2001",
    name: "Em Quad",
    shortTitle: "U+2001 Em Quad Character",
    char: "\u2001",
    widthLabel: "1 Em (Full Font Point Size)",
    widthRatio: "1.0 em (Equals font height)",
    unicodeBlock: "General Punctuation",
    category: "Separator, Space (Zs)",
    htmlDecimal: "&#8193;",
    htmlNamed: "None (use &#8193; or &#x2001;)",
    cssEscape: "\\2001",
    jsEscape: "\\u2001",
    utf8Hex: "0xE2 0x80 0x81",
    utf16Hex: "0x2001",
    urlEncoded: "%E2%80%81",
    metaTitle: "U+2001 Em Quad Unicode Space — Copy, Width & HTML Code",
    metaDescription:
      "Copy U+2001 Em Quad (&#8193;) fixed-width 1 em blank space character. View CSS \\2001, UTF-8 bytes, width comparison with Em Space, and usage tips.",
    heroSummary:
      "A square fixed-width Unicode space equal to 1 em—the full point size of the active font—traditionally called a 'mutton quad' in typesetting.",
    overview: [
      "U+2001 (Em Quad) has a horizontal advance width equal to 1 em (twice the width of an En Quad U+2000). If your text is rendered at 16px, an Em Quad is 16px wide.",
      "Just like En Quad decomposes to En Space, U+2001 is canonically equivalent to U+2003 (Em Space) in Unicode normalization. Both deliver wide, consistent indentation in environments where standard spaces are too narrow.",
    ],
    comparisonNote:
      "Em Quad (U+2001) matches U+2003 (Em Space) at 1.0 em width—roughly 3 to 4 times wider than a regular spacebar space (U+0020). Use it when you want wide paragraph indentation without tabs.",
    useCases: [
      {
        title: "Wide Plain-Text Indentation",
        description:
          "Simulates a clean 1-em paragraph indent in social posts, bios, and notes where the Tab key does not work.",
      },
      {
        title: "Visual Column Alignment",
        description:
          "Aligns labels and headers cleanly in plain-text interfaces using predictable 1-em units.",
      },
      {
        title: "Typesetting & Legacy Compatibility",
        description:
          "Maintains exact 1-em quad semantics in publishing pipelines and Unicode converters.",
      },
    ],
    compatibility: [
      {
        platform: "Web Browsers & CSS",
        status: "Supported",
        note: "Renders at full 1 em width and does not collapse like standard U+0020 spaces.",
      },
      {
        platform: "Instagram / Social Captions",
        status: "Supported",
        note: "Great for wide centered captions or visual indentation.",
      },
      {
        platform: "Unicode Normalization",
        status: "Partial",
        note: "Systems applying NFC/NFD normalization convert U+2001 into U+2003 (Em Space).",
      },
    ],
    faqs: [
      {
        question: "How wide is U+2001 Em Quad?",
        answer:
          "It is 1 em wide—equal to the font's point size (for example, 16px wide in 16px text), making it roughly four times wider than a regular space.",
      },
      {
        question: "Why is Em Quad equivalent to Em Space (U+2003)?",
        answer:
          "Both represent a 1-em wide space. Unicode preserves U+2001 for historical typesetting compatibility and canonically maps it to U+2003.",
      },
      {
        question: "Can I use U+2001 to indent paragraphs on Instagram or LinkedIn?",
        answer:
          "Yes, U+2001 works well for adding clean visual indentation inside multi-line posts or captions, or you can use our Text Spacer tool for automatic line-break preservation.",
      },
    ],
  },
  "en-space": {
    slug: "en-space",
    codePoint: "U+2002",
    name: "En Space",
    shortTitle: "U+2002 En Space (&ensp;)",
    char: "\u2002",
    widthLabel: "1 En (0.5 Em Fixed Width)",
    widthRatio: "0.5 em (Half font size)",
    unicodeBlock: "General Punctuation",
    category: "Separator, Space (Zs)",
    htmlDecimal: "&#8194;",
    htmlNamed: "&ensp;",
    cssEscape: "\\2002",
    jsEscape: "\\u2002",
    utf8Hex: "0xE2 0x80 0x82",
    utf16Hex: "0x2002",
    urlEncoded: "%E2%80%82",
    metaTitle: "U+2002 En Space (&ensp;) — Copy, HTML & Typography Guide",
    metaDescription:
      "Copy U+2002 En Space (&ensp;) with one click. Fixed half-em Unicode whitespace with HTML &#8194;, CSS \\2002, comparison vs &nbsp; & &emsp;, and FAQs.",
    heroSummary:
      "The standard 1-en (0.5 em) fixed-width web and typography space, widely known by its named HTML entity &ensp;.",
    overview: [
      "U+2002 (En Space) is exactly half the width of an Em Space (U+2003) and is roughly twice as wide as a normal U+0020 space. Because it has a dedicated HTML named entity (&ensp;), it is the preferred 0.5-em space on the web.",
      "Unlike regular spaces, browsers do not collapse consecutive &ensp; characters, making U+2002 ideal for spacing UI elements, numeric tables, email templates, and formatted captions.",
    ],
    comparisonNote:
      "Compared to &nbsp; (U+00A0, variable ~0.25 em, non-breaking), &ensp; (U+2002) is consistently 0.5 em wide and allows normal line wrapping while still resisting HTML whitespace collapse.",
    useCases: [
      {
        title: "HTML Spacing Without Extra CSS",
        description:
          "Insert &ensp; between labels, icons, or inline metadata when you want an exact half-em gap.",
      },
      {
        title: "Consistent Numeric Alignment",
        description:
          "Matches the standard width of tabular digits (often 1 en wide) in plain-text lists and invoices.",
      },
      {
        title: "Social Media Bios & Captions",
        description:
          "Provides reliable medium-wide spacing inside bio headers without needing invisible Hangul fillers.",
      },
    ],
    compatibility: [
      {
        platform: "HTML / CSS / Emails",
        status: "Supported",
        note: "Full native support using &ensp;, &#8194;, or literal U+2002.",
      },
      {
        platform: "Discord / Notion / Docs",
        status: "Supported",
        note: "Renders cleanly at 0.5 em width inside titles, descriptions, and formatted blocks.",
      },
      {
        platform: "Instagram / WhatsApp",
        status: "Supported",
        note: "Retained between text characters; for completely blank lines, pair with our Text Spacer.",
      },
    ],
    faqs: [
      {
        question: "What does &ensp; stand for in HTML?",
        answer:
          "&ensp; is the HTML named entity for En Space (U+2002), a fixed-width space equal to half the font's point size (0.5 em).",
      },
      {
        question: "Does &ensp; prevent line breaks like &nbsp;?",
        answer:
          "No. En Space preserves its width and does not collapse in HTML, but it still allows a line to wrap normally if the text reaches the container edge.",
      },
      {
        question: "Which is wider: &ensp; or &emsp;?",
        answer:
          "&emsp; (Em Space, U+2003) is twice as wide as &ensp; (En Space, U+2002): 1.0 em vs 0.5 em.",
      },
    ],
  },
  "em-space": {
    slug: "em-space",
    codePoint: "U+2003",
    name: "Em Space",
    shortTitle: "U+2003 Em Space (&emsp;)",
    char: "\u2003",
    widthLabel: "1 Em (Full Font Point Size)",
    widthRatio: "1.0 em (2x En Space)",
    unicodeBlock: "General Punctuation",
    category: "Separator, Space (Zs)",
    htmlDecimal: "&#8195;",
    htmlNamed: "&emsp;",
    cssEscape: "\\2003",
    jsEscape: "\\u2003",
    utf8Hex: "0xE2 0x80 0x83",
    utf16Hex: "0x2003",
    urlEncoded: "%E2%80%83",
    metaTitle: "U+2003 Em Space (&emsp;) — Copy, HTML & Wide Indent Guide",
    metaDescription:
      "Copy U+2003 Em Space (&emsp;) one-click wide blank character (1.0 em). View HTML &#8195;, CSS \\2003, UTF-8 0xE2 0x80 0x83, and indentation examples.",
    heroSummary:
      "The widest standard fixed-width Unicode space (1.0 em), known in HTML as &emsp; and widely used for clean paragraph indentation and wide spacing.",
    overview: [
      "U+2003 (Em Space) has a width equal to 1 em—the full font size of the text around it. Because a standard word space is roughly 0.25 em, one Em Space equals about four normal spaces.",
      "With its built-in HTML entity (&emsp;) and universal font support, U+2003 is the go-to character for indenting prose, spacing navigation links in emails, and centering captions on platforms that strip regular spaces.",
    ],
    comparisonNote:
      "Em Space (U+2003) is twice as wide as En Space (U+2002) and roughly 4x wider than U+0020. For invisible usernames in games like Free Fire that disallow Space-category characters, use Hangul Filler (U+3164) instead.",
    useCases: [
      {
        title: "True Paragraph Indentation",
        description:
          "Drop one or two &emsp; characters at the start of a paragraph for classic book-style indentation on the web or social media.",
      },
      {
        title: "HTML Email & UI Spacing",
        description:
          "Create crisp horizontal gaps in HTML email headers without relying on spacer images or complex padding hacks.",
      },
      {
        title: "Wide Centering on Social Bios",
        description:
          "Push bio headings or aesthetic dividers toward the center on Instagram, TikTok, and X.",
      },
    ],
    compatibility: [
      {
        platform: "HTML / Web Browsers",
        status: "Supported",
        note: "Native support via &emsp; and &#8195;; browsers preserve multiple &emsp; spaces.",
      },
      {
        platform: "Instagram / TikTok / X",
        status: "Supported",
        note: "Commonly used for centering lines and creating wide visual gaps inside bios.",
      },
      {
        platform: "Free Fire / PUBG Names",
        status: "Partial",
        note: "Some games treat Zs spaces specially; Hangul Filler (U+3164) has higher acceptance for gaming nicknames.",
      },
    ],
    faqs: [
      {
        question: "How many normal spaces equal one U+2003 Em Space?",
        answer:
          "Approximately 3 to 4 standard U+0020 spaces, depending on the typeface, because an Em Space is fixed at 1.0 em (100% of the font size).",
      },
      {
        question: "How do I insert an Em Space in HTML?",
        answer:
          "Use &emsp; (named entity) or &#8195; (numeric entity), or paste the copied U+2003 character directly.",
      },
      {
        question: "Can I use Em Space as an invisible message on WhatsApp?",
        answer:
          "Standalone whitespace characters like U+2003 may still be trimmed by WhatsApp's empty-message validator. For blank WhatsApp messages, copy Hangul Filler (U+3164) or Braille Blank (U+2800) on our home page.",
      },
    ],
  },
};

export const UNICODE_PAGE_SLUGS = Object.keys(UNICODE_PAGES_DATA);
