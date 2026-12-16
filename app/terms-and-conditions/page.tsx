import { LegalDocumentPage } from "../components/legal-document";
import { termsAndConditions } from "../content/legal";
import { pageMetadata } from "../content/metadata";

export const metadata = pageMetadata({
  path: termsAndConditions.path,
  title: termsAndConditions.metadataTitle,
  description: termsAndConditions.metadataDescription,
});

export default function TermsAndConditionsPage() {
  return <LegalDocumentPage document={termsAndConditions} />;
}
