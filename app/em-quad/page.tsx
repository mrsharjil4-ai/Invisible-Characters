import { StructuredData } from "@/components/StructuredData";
import { UnicodeCharacterPage } from "@/components/UnicodeCharacterPage";
import { buildUnicodeMetadata, buildUnicodeSchemas } from "@/lib/unicode-page-builder";

const SLUG = "em-quad";

export const metadata = buildUnicodeMetadata(SLUG);

export default function EmQuadCharacterPage() {
  const { webPageSchema, faqSchema } = buildUnicodeSchemas(SLUG);
  return (
    <>
      <StructuredData schema={webPageSchema} />
      <StructuredData schema={faqSchema} />
      <UnicodeCharacterPage slug={SLUG} />
    </>
  );
}
