const env = import.meta.env;

export const siteConfig = {
  name: "Vaku",
  url: (env.VITE_SITE_URL as string | undefined) ?? "https://vaku.example.com",
  releaseManifestUrl: (env.VITE_RELEASE_MANIFEST_URL as string | undefined) ?? "/releases/latest.json",
  docsBaseUrl: "https://vaku-website.vercel.app/documents",
  supportEmail: (env.VITE_SUPPORT_EMAIL as string | undefined) ?? "",
  feedbackUrl: (env.VITE_FEEDBACK_URL as string | undefined) ?? "",
  social: [
    { label: "GitHub", url: (env.VITE_GITHUB_URL as string | undefined) ?? "" },
    { label: "X", url: (env.VITE_X_URL as string | undefined) ?? "" },
    { label: "Instagram", url: (env.VITE_INSTAGRAM_URL as string | undefined) ?? "" },
  ],
  // To show the QR: put the image in public/images/ and set qrImage to "/images/upi-qr.png".
  upi: { qrImage: "" as string, id: "" as string },
  legalUpdated: "2026-12-20",
} as const;
