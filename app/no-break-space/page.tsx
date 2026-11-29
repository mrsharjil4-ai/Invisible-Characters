import { StructuredData } from "@/components/StructuredData";
import { UnicodeCharacterPage } from "@/components/UnicodeCharacterPage";
import { buildUnicodeMetadata, buildUnicodeSchemas } from "@/lib/unicode-page-builder";

const SLUG = "no-break-space";

export const metadata = buildUnicodeMetadata(SLUG);

export default function NoBreakSpaceCharacterPage() {
  const { webPageSchema, faqSchema } = buildUnicodeSchemas(SLUG);
  return (
    <>
      <StructuredData schema={webPageSchema} />
      <StructuredData schema={faqSchema} />
      <UnicodeCharacterPage slug={SLUG} />
    </>
  );
}
