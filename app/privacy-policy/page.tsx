import { LegalDocumentPage } from "../components/legal-document";
import { privacyPolicy } from "../content/legal";
import { pageMetadata } from "../content/metadata";

export const metadata = pageMetadata({
  path: privacyPolicy.path,
  title: privacyPolicy.metadataTitle,
  description: privacyPolicy.metadataDescription,
});

export default function PrivacyPolicyPage() {
  return <LegalDocumentPage document={privacyPolicy} />;
}
