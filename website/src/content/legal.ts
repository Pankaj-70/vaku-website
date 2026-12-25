export interface LegalSection {
  heading: string;
  body: string[];
}

export interface LegalDoc {
  title: string;
  intro: string;
  sections: LegalSection[];
}

// Text in [CONFIRM: ...] is rendered as a highlighted placeholder.
// Replace all highlighted items before publishing.

export const privacyPolicy: LegalDoc = {
  title: "Privacy Policy",
  intro:
    "This Privacy Policy explains what information Vaku collects, why we collect it, who we share it with, and the choices you have. Vaku is operated by [CONFIRM: legal name of operator], [CONFIRM: business address]. Contact: [CONFIRM: privacy email].",

  sections: [
    {
      heading: "1. The short version",
      body: [
        "Vaku lets you search your phone's photos by describing them in words, for example, 'sunset at the beach'.",
        "Your original photos stay on your phone. We do not receive your original files.",
        "To make search work, the app sends a small, low-resolution copy of each photo you allow to our server. That copy has its location and other metadata removed. It is analysed by an AI service and then discarded. We keep only a numeric fingerprint (an embedding), a hash, and the file name.",
        "You choose which albums Vaku can use. Hidden photos are never uploaded or searched.",
        "We do not sell your data and we do not show ads. The app contains no advertising or analytics SDKs."
      ]
    },
    {
      heading: "2. Information we collect",
      body: [
        "2.1 Account information: When you create an account we collect your email address and a password. Your password is never stored in readable form: we store only a salted Argon2 hash. We also store a randomly generated user ID and the date your account was created.",
        "If you use Forgot Password, we create a six-digit reset code, store only a hash of it with its expiry time and number of attempts, and email the code to you.",
        "2.2 Sign-in sessions: When you sign in we issue an access token and a refresh token. On our server we store only a hash of each refresh token, together with its expiry (10 days) and whether it has been revoked. On your phone, tokens are encrypted using a key held in the Android Keystore.",
        "2.3 Photo data used for search: For every eligible photo, the app creates a small JPEG copy on your phone (the shorter side is about 448 pixels), which removes EXIF metadata including GPS location, and calculates a SHA-256 hash of the original file. It then sends the small JPEG copy, the SHA-256 hash of the original photo, and the file name to our server.",
        "Our server decodes the copy in memory, may shrink it further (to about 512 pixels on the shorter side), and sends it to our AI embedding provider to produce an embedding: a list of numbers that describes what the picture looks like. We do not store the image file.",
        "What we store, linked to your user ID, is the embedding, the SHA-256 hash, and the file name. Because file names can sometimes contain personal information, such as a person's name, please be aware that the name is stored.",
        "If you edit a photo in the app, for example by removing metadata or changing its location, the photo's bytes and hash change. The app then tells our server the new hash and file name so your search index stays correct. The location itself is written only to the photo on your phone.",
        "2.4 Search queries: When you search, the text you type is sent to our server and on to our AI embedding provider so it can be compared with your photos' embeddings. We use it only to return results to you and we do not save your search history on our server. Your recent searches are kept on your phone only, and you can clear them.",
        "2.5 Tags: Tags you add to photos are saved on our server, linked to your user ID and the photo's hash, with the time of the last edit. This lets your tags sync between your devices. An empty record is kept if you remove all tags so that your other phones learn about the removal.",
        "2.6 Technical information: When your phone contacts our server, we and our hosting provider may receive your IP address, device/network information and request details. We use your IP address to limit repeated login or password-reset attempts. Our hosting provider may keep standard server logs for security and troubleshooting.",
        "2.7 Information that stays on your phone: Your choices about excluded albums and hidden photos, favourites, ratings, collections, pinned albums, album covers, recent searches, upload queue and progress, your photo hash index, a local database of places, and on-device labels created by Google ML Kit image labelling are stored only on your device and are not sent to us. These items are excluded from Android cloud backup and device transfer.",
        "2.8 Location: Vaku does not track your location. Photos' own location data is read on your phone to show a photo on the map or to let you edit it. If you tap Use my location when choosing a place for a photo, the app reads your phone's current location on the device to centre the map. Your location is not sent to our server.",
        "2.9 Guest mode: If you continue as a guest, we do not create an account and you do not upload photos to our server. Features that need an account, such as AI search, are unavailable until you sign up."
      ]
    },
    {
      heading: "3. Permissions the app asks for",
      body: [
        "Photos and media: To show your gallery and, for albums you allow, to create the small copies used for search.",
        "Access media location: To read a photo's location on your phone so you can see and edit it.",
        "Location (approximate or precise): Optional. Used to centre the map on where you are when choosing a place for a photo.",
        "Internet and network state: To sign in, upload, search and load maps.",
        "Notifications and foreground service: To show upload and analysis progress while the app works in the background.",
        "Write access: Requested per action to save edits, metadata changes, or trash or delete photos you choose to change.",
        "Set wallpaper: Only when you choose to set a photo as wallpaper.",
        "Biometric or screen lock: To protect your Hidden photos with your fingerprint, face or phone lock. This is handled by Android; we never receive your biometric data.",
        "You can withdraw any permission at any time in your phone's settings. Some features will stop working."
      ]
    },
    {
      heading: "4. Service providers we share information with",
      body: [
        "We share information only with companies that help us run Vaku, and only as needed.",
        "Hosting provider (Render): Runs our API server. Receives everything your phone sends to our server, including your IP address.",
        "Vector database provider (Qdrant): Stores your embeddings, hashes and file names. [CONFIRM: Qdrant hosting provider and processing region.]",
        "AI embedding provider (Jina AI): Receives the small, metadata-free image copies and your search text to convert them into embeddings. Jina processes this data under its own terms and privacy policy.",
        "Email provider: Delivers password-reset emails to your email address. [CONFIRM: SMTP provider name.]",
        "OpenFreeMap: When you open a map in the app, your phone requests map tiles directly from OpenFreeMap, which can see your IP address and the map area you view.",
        "Photon (komoot) and your phone's geocoder: When you search for a place name, the text you typed is sent to your phone's geocoder service (usually Google) and, if that finds nothing, to the Photon service. Photos are never sent.",
        "Google: Google Play delivers the app and Android provides the geocoder and ML Kit libraries. ML Kit labelling runs on your device.",
        "We may also disclose information if required by law, to enforce our Terms, to protect the rights, safety or security of users or the public, or in connection with a merger or sale of the business.",
        "We do not sell your personal information and do not share it for advertising."
      ]
    },
    {
      heading: "5. How we use information",
      body: [
        "We use the information above to create and secure your account and sign you in; index your photos and return results when you search; sync tags between your devices; send password-reset emails; prevent abuse, fix bugs and keep the service reliable; and comply with legal obligations.",
        "We do not use your photos to train AI models and we do not instruct our providers to do so. Please read your provider's terms for how they handle data."
      ]
    },
    {
      heading: "6. Your control over which photos are used",
      body: [
        "You choose which albums Vaku may read. Photos in excluded albums are not uploaded.",
        "Photos you mark as Hidden are never uploaded or searched. If a photo was uploaded before you hid it, hiding it removes it from search results.",
        "You can switch on Upload on Wi-Fi only, pause uploads, or sign out at any time.",
        "Photos you move to trash or delete on your phone are skipped by the upload queue."
      ]
    },
    {
      heading: "7. Data retention",
      body: [
        "Account data, embeddings, hashes, file names and tags are kept while your account is active.",
        "Refresh tokens are deleted after they expire (10 days). Password-reset codes are deleted after expiry (within about a day).",
        "Server logs at our hosting provider are kept according to its standard schedule.",
        "Data on your phone stays until you clear the app's data or uninstall it.",
        "When your account is deleted we delete your account record, tags, embeddings, hashes and file names, except where we must keep something to meet a legal obligation.",
        "[CONFIRM: account deletion procedure and expected deletion timeframe.]"
      ]
    },
    {
      heading: "8. Security",
      body: [
        "Communication between the app and our server uses HTTPS. Passwords are hashed with Argon2, login tokens are encrypted on your device with the Android Keystore, and each user's embeddings are queried only with that user's ID. We also limit repeated login attempts.",
        "No system is perfectly secure, so we cannot guarantee absolute security. If we learn of a breach affecting your data we will notify you and the authorities as required by law."
      ]
    },
    {
      heading: "9. Your rights and choices",
      body: [
        "Depending on where you live, for example under India's Digital Personal Data Protection Act, 2023, the EU/UK GDPR, or similar laws, you may have the right to access the personal data we hold about you and get a copy; correct inaccurate data or change your password in the app; ask us to delete your account and associated data; withdraw consent; object to or restrict certain processing; and make a complaint to your local data protection authority.",
        "To exercise any right, email [CONFIRM: privacy contact email] from the address registered to your account. We may need to verify your identity and will respond within the time required by law and in any event within [CONFIRM: response timeframe].",
        "Grievance / Data Protection contact: [CONFIRM: name, title, email and address]."
      ]
    },
    {
      heading: "10. Children",
      body: [
        "Vaku is not intended for anyone under [CONFIRM: minimum age] years of age, and we do not knowingly collect personal data from children. If you believe a child has created an account, contact us and we will address the matter in accordance with applicable law."
      ]
    },
    {
      heading: "11. International transfers",
      body: [
        "Our providers may process data in countries other than yours, including the United States and the European Union. Where required, we rely on appropriate safeguards for those transfers."
      ]
    },
    {
      heading: "12. Changes to this policy",
      body: [
        "We may update this Privacy Policy from time to time. If we make material changes we will notify you in the app or by email and update the Last updated date above. Continued use after the effective date means you accept the updated policy, where permitted by law."
      ]
    },
    {
      heading: "13. Contact",
      body: [
        "[CONFIRM: legal name of operator]",
        "[CONFIRM: registered/business address]",
        "Email: [CONFIRM: privacy contact email]"
      ]
    }
  ]
};

export const terms: LegalDoc = {
  title: "Terms of Service",
  intro:
    "These Terms of Service are a binding agreement between you and [CONFIRM: legal name of operator] (Vaku, we, us), of [CONFIRM: business address]. They govern your use of the Vaku mobile app and related servers and services. Please read these Terms and our Privacy Policy carefully.",

  sections: [
    {
      heading: "Effective date and acceptance",
      body: [
        "Effective date: December 18, 2026.",
        "Last updated: December 18, 2026.",
        "By ticking the box when you create an account, or by using the Service, you confirm that you accept these Terms. If you do not accept, do not create an account or use the Service."
      ]
    },
    {
      heading: "1. What Vaku does",
      body: [
        "Vaku is a photo-gallery app that lets you browse and organise the photos on your Android phone and search them by describing them in words.",
        "To power search, the app creates a small, metadata-free copy of each photo you allow and sends it to our servers, where an AI model converts it into a numeric representation used for matching.",
        "Your original photos remain on your phone. The Privacy Policy explains this in detail."
      ]
    },
    {
      heading: "2. Eligibility",
      body: [
        "You must be at least [CONFIRM: minimum age, proposed 18] years old (or the age of majority where you live) and able to enter a binding contract to create an account.",
        "If you use Vaku on behalf of an organisation, you confirm you have authority to bind it.",
        "You may browse the app as a guest without an account, but some features require an account."
      ]
    },
    {
      heading: "3. Your account",
      body: [
        "You must provide a valid email address and keep your details accurate.",
        "You are responsible for keeping your password confidential and for everything that happens under your account. Tell us promptly at [CONFIRM: support email] if you suspect unauthorised access.",
        "One person per account. Do not share or sell your account.",
        "We may suspend or refuse accounts that breach these Terms or that we reasonably believe are compromised."
      ]
    },
    {
      heading: "4. Your photos and your content",
      body: [
        "4.1 Ownership: You keep all rights in your photos, tags and other content (Your Content). We do not claim ownership of it.",
        "4.2 Licence to us: You grant us a limited, worldwide, non-exclusive, royalty-free licence to process Your Content, including transmitting it to and having it processed by our service providers, solely to provide, secure and improve the Service for you, as described in the Privacy Policy.",
        "This licence ends when you delete your account, apart from copies we must keep by law. We will not use Your Content to train AI models or share it for advertising.",
        "4.3 Your promises: You confirm that you own Your Content or have the right and any consent needed to use it with the Service, including consent from people who appear in photos where the law requires it. You are responsible for choosing which albums Vaku can read.",
        "4.4 What you may not upload: You must not use the Service to upload or process content that sexually exploits or endangers children; is unlawful or infringes anyone's intellectual property, privacy or other rights; depicts or promotes violence, terrorism or hate in violation of the law; or contains malware or is designed to disrupt the Service.",
        "We may remove embeddings or data, suspend or terminate accounts, and report to authorities when this section is breached."
      ]
    },
    {
      heading: "5. Acceptable use",
      body: [
        "You agree not to misuse the Service, interfere with it, or probe, scan or test its security without our written permission.",
        "You must not bypass rate limits, upload limits or the protections we put around the Service, or use it to run an excessive volume of requests.",
        "You must not access or try to access another person's account or data.",
        "You must not reverse engineer, decompile or copy the app or its servers, except as permitted by law.",
        "You must not use automated means such as bots or scripts to access the Service other than through the official app.",
        "You must not use the Service to build a competing product or to analyse photos you do not have the right to process.",
        "You must not resell, sublicense or commercially exploit the Service without our permission."
      ]
    },
    {
      heading: "6. How the app works with the photos on your phone",
      body: [
        "Vaku can do more than display photos. With the permissions you grant, and when you tell it to, the app can edit photos (such as brightness, crop and rotation), change or remove photo metadata (including location and date), move photos to trash or delete them, create collections, hide photos, and set a photo as your wallpaper.",
        "Android will ask you to approve changes to or deletion of photos. Please read those prompts before you confirm.",
        "You are responsible for backing up your photos. We do not store your original photos and cannot recover them.",
        "Hidden photos and collections are organised inside the app on your phone. Hidden is a privacy feature within Vaku; it does not encrypt your photos and they remain visible to other apps with access to your photo library.",
        "Biometric or screen-lock protection for Hidden photos is provided by Android. We never receive your fingerprint, face or PIN."
      ]
    },
    {
      heading: "7. AI search is not perfect",
      body: [
        "Search results are generated by an AI model and are based on similarity, not exact matching. Results may be incomplete, irrelevant or wrong, and labels created on your device may be inaccurate.",
        "Do not rely on Vaku for any purpose where an error could cause harm, such as legal, medical, safety or evidentiary use.",
        "Vaku does not identify people by their faces."
      ]
    },
    {
      heading: "8. Availability and changes to the Service",
      body: [
        "We work to keep the Service running, but we do not promise that it will be uninterrupted, error-free or always fast.",
        "Parts of the Service depend on third parties, including hosting, database, AI and map providers, and may be unavailable at times.",
        "We may add, change, limit or remove features, or suspend the Service for maintenance, security or legal reasons.",
        "The Service is currently provided free of charge. If we introduce paid features we will tell you before you are charged, and any paid terms will be shown to you at that time."
      ]
    },
    {
      heading: "9. Third-party services",
      body: [
        "The Service relies on third-party providers, including hosting, vector storage, AI embedding, email delivery, mapping and place-search services, and Google Play and Android.",
        "They may have their own terms and privacy policies, and we are not responsible for them. See the Privacy Policy for the list."
      ]
    },
    {
      heading: "10. Our intellectual property",
      body: [
        "The app, its design, code, logo, name and all content we provide (other than Your Content) belong to us or our licensors and are protected by law.",
        "We grant you a personal, non-exclusive, non-transferable, revocable licence to install and use the app on your devices for your own personal use, subject to these Terms.",
        "Open-source components in the app are licensed under their own licences."
      ]
    },
    {
      heading: "11. Feedback",
      body: [
        "If you send us ideas or feedback, you agree that we may use them without obligation to you."
      ]
    },
    {
      heading: "12. Ending your use",
      body: [
        "By you: You can stop using the Service at any time by signing out and uninstalling the app.",
        "To delete your account and the data we hold about you, email [CONFIRM: privacy contact email] from your registered address [CONFIRM: confirm whether an in-app Delete account option exists]. See the Privacy Policy for what is deleted.",
        "By us: We may suspend or end your access immediately if you breach these Terms or the law, if your use harms the Service or others, if required by law, or if we stop offering the Service. Where reasonable we will give you notice and, if possible, a chance to export or retain your tags.",
        "Sections that by their nature should survive termination, including 4.2 as to retained copies, 10, 13, 14, 15 and 16, will survive."
      ]
    },
    {
      heading: "13. Disclaimers",
      body: [
        "To the maximum extent permitted by law, the Service is provided as is and as available, without warranties of any kind, whether express or implied, including warranties of merchantability, fitness for a particular purpose, accuracy and non-infringement.",
        "We do not warrant that the Service will meet your requirements, that results will be accurate, or that your data will never be lost or corrupted."
      ]
    },
    {
      heading: "14. Limitation of liability",
      body: [
        "To the maximum extent permitted by law, we and our directors, employees and partners will not be liable for any indirect, incidental, special, consequential or punitive damages, or for loss of profits, data, photos or goodwill, arising from or related to your use of (or inability to use) the Service, even if advised of the possibility.",
        "Our total liability for any claim relating to the Service will not exceed the greater of (a) the amount you paid us in the 12 months before the claim, or (b) [CONFIRM: liability cap, proposed INR 1,000].",
        "Nothing in these Terms excludes or limits liability that cannot be excluded or limited by law, including for fraud, or for death or personal injury caused by negligence. Some jurisdictions do not allow certain limits, so parts of this section may not apply to you."
      ]
    },
    {
      heading: "15. Indemnity",
      body: [
        "To the extent permitted by law, you agree to indemnify and hold us harmless from claims, losses and expenses (including reasonable legal fees) arising from Your Content, your breach of these Terms, or your violation of any law or third-party right."
      ]
    },
    {
      heading: "16. Governing law and disputes",
      body: [
        "These Terms are governed by the laws of [CONFIRM: governing country, proposed India], without regard to conflict-of-law rules.",
        "The courts at [CONFIRM: city and state] will have exclusive jurisdiction, except that you may bring a claim in the courts of your place of residence if mandatory consumer law gives you that right.",
        "We encourage you to contact us first at [CONFIRM: support email] so we can try to resolve the issue informally."
      ]
    },
    {
      heading: "17. Changes to these Terms",
      body: [
        "We may update these Terms from time to time. If we make material changes, we will give you reasonable notice in the app or by email before they take effect and ask you to accept the updated Terms where the law requires.",
        "If you do not agree, you must stop using the Service and may delete your account. Continued use after the effective date means you accept the new Terms."
      ]
    },
    {
      heading: "18. General",
      body: [
        "These Terms and the Privacy Policy are the entire agreement between you and us about the Service.",
        "If a part is found unenforceable, the rest stays in effect. Our failure to enforce a right is not a waiver.",
        "You may not assign these Terms without our consent; we may assign them in connection with a merger, acquisition or sale of assets.",
        "You agree that electronic communications satisfy any legal requirement that communications be in writing."
      ]
    },
    {
      heading: "19. Contact",
      body: [
        "[CONFIRM: legal name of operator]",
        "[CONFIRM: registered/business address]",
        "Support: [CONFIRM: support email]",
        "Privacy: [CONFIRM: privacy email]"
      ]
    }
  ]
};
