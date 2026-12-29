import { siteConfig } from "../config/siteConfig";

export type LegalDocId = "terms-and-conditions" | "privacy-policy";

/** PDF link for a legal document, or null when VITE_DOCS_BASE_URL is not set. */
export function getDocumentPdfUrl(id: LegalDocId): string | null {
  const base = siteConfig.docsBaseUrl.replace(/\/+$/, "");
  console.log(base);
  return base ? `${base}/${id}.pdf` : null;
}
