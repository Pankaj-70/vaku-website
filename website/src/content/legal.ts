export interface LegalSection { heading: string; body: string[] }
export interface LegalDoc { title: string; intro: string; sections: LegalSection[] }

// Text in [CONFIRM: ...] is rendered as a highlighted placeholder. Replace it before publishing.
export const privacyPolicy: LegalDoc = {
  title: "Privacy Policy",
  intro: "DRAFT written from the Vaku source code. It has not been reviewed by a lawyer. Every [CONFIRM: ...] item needs your input before publishing.",
  sections: [
    { heading: "Who we are", body: ["Vaku is an Android app and online search service operated by [CONFIRM: legal name and address of the operator]. Contact: [CONFIRM: privacy contact email]."] },
    { heading: "Information we process", body: [
      "Account: your email address and a hashed (Argon2) password. Sign-in uses short-lived access tokens and refresh tokens; refresh tokens are stored on our server as hashes.",
      "Photos you choose to index: the app uploads a small JPEG copy (shortest side 448 px) of photos in the albums you turn on in Collections. The copy is re-encoded, which removes EXIF data, so GPS location is not uploaded. Photos in Hidden are not uploaded.",
      "Search index: for each indexed photo we store a SHA-256 hash of the original file, the file name, a numeric embedding (512 values) and your user ID. The server code we reviewed does not write the uploaded image to storage.",
      "Search queries: the text you type is sent to our server to be turned into an embedding and matched against your own photos.",
      "Tags: if you turn on tag sync, the tags you add to photos are stored with your account.",
      "Password reset: a reset code is emailed to you and expires after 10 minutes.",
      "On your phone only: ML Kit labels, albums, collections, hidden-photo choices, recent searches and EXIF location used for the map."] },
    { heading: "Third parties", body: [
      "Jina AI (embeddings): photo copies and search text are sent to the Jina AI API to create embeddings. [CONFIRM: Jina AI’s retention terms for submitted data.]",
      "Qdrant (vector storage): embeddings are stored in a Qdrant database. [CONFIRM: Qdrant hosting provider and region.]",
      "Backend hosting: the API is served from project-vaku.onrender.com (Render). [CONFIRM: region and database location.]",
      "Email delivery: password-reset emails are sent through [CONFIRM: SMTP provider].",
      "Maps: map tiles are loaded from OpenFreeMap / OpenStreetMap services, which can see your IP address.",
      "Google ML Kit: image labeling runs on your device."] },
    { heading: "Your choices", body: [
      "You choose which albums are indexed, can stop uploads, and can sign out at any time.",
      "Deleting your data: the app shows a “Delete my data from Vaku” option, but we found no matching server endpoint in the code. [CONFIRM: how account and data deletion works and how long it takes.]"] },
    { heading: "Retention and security", body: ["Data is retained [CONFIRM: retention period]. Connections to the API use HTTPS. Vaku Search is not a backup; keep your own copy of your photos."] },
    { heading: "Children", body: ["[CONFIRM: minimum age and policy for children.]"] },
    { heading: "Changes", body: ["We will update the date above when this policy changes."] },
  ],
};

export const terms: LegalDoc = {
  title: "Terms & Conditions",
  intro: "DRAFT placeholder. It has not been reviewed by a lawyer and must be replaced with your real terms.",
  sections: [
    { heading: "Using Vaku", body: ["By installing or using Vaku you agree to these terms. [CONFIRM: full terms of service text.]"] },
    { heading: "Your account and content", body: ["You are responsible for your account and for the photos you choose to index. Vaku Search is not a backup service. [CONFIRM: licence granted to you and content rules.]"] },
    { heading: "Availability and liability", body: ["[CONFIRM: warranty disclaimer, limitation of liability and governing law.]"] },
    { heading: "Contact", body: ["[CONFIRM: operator name and contact email.]"] },
  ],
};
