import { StructuredData } from "@/components/StructuredData";
import { UnicodeCharacterPage } from "@/components/UnicodeCharacterPage";
import { buildUnicodeMetadata, buildUnicodeSchemas } from "@/lib/unicode-page-builder";

const SLUG = "en-space";

export const metadata = buildUnicodeMetadata(SLUG);

export default function EnSpaceCharacterPage() {
  const { webPageSchema, faqSchema } = buildUnicodeSchemas(SLUG);
  return (
    <>
      <StructuredData schema={webPageSchema} />
      <StructuredData schema={faqSchema} />
      <UnicodeCharacterPage slug={SLUG} />
    </>
  );
}
