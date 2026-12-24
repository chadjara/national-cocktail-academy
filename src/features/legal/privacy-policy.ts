import { appConfig } from "~/config/app.config";

/**
 * The privacy policy for the NCA iPhone app, as data. This text must match
 * the official copy at `appConfig.academy.privacyPolicyUrl` word for word;
 * the publisher maintains that page, and any change there is mirrored here
 * (and vice versa) in the same release. Update `policyLastUpdated` with it.
 *
 * It describes what the app does today and promises nothing about the future
 * or about security: no "never", "always" or "only", and no guarantees
 * (privacy-policy.test.ts checks). It must still be true: if the app starts
 * to collect or send anything, change this first.
 */

export const policyLastUpdated = "24 December 2026";

export type PolicyLink = { label: string; href: string };

export type PolicyBlock =
  | { kind: "paragraph"; text: string }
  | { kind: "list"; items: readonly string[] }
  | { kind: "link"; before: string; link: PolicyLink; after: string };

export type PolicySection = { id: string; heading: string; blocks: readonly PolicyBlock[] };

export const policySummary: readonly string[] = [
  "NCA currently has no accounts, in-app analytics, advertising or tracking.",
  "NCA is designed to store your saved specs, bar inventory, preferences and training records on your device, not to send them to us.",
  "We attempt to prevent leaks and loss, but no app, device or service is completely secure. We do not guarantee the privacy or security of your information. Please read “No guarantees” and “Limits on our responsibility” below.",
];

export type StoredItem = { item: string; why: string; when: "now" | "planned" };

export const storedOnDevice: readonly StoredItem[] = [
  {
    item: "That you confirmed your age, and the date",
    why: "So the app does not ask you every time.",
    when: "now",
  },
  { item: "Saved specs", why: "So your favorites are there when you open the app.", when: "now" },
  {
    item: "Bottles marked in My Bar",
    why: "To show what you can make and what to buy next.",
    when: "now",
  },
  { item: "Units (oz or ml) and theme", why: "To remember your display preferences.", when: "now" },
  {
    item: "Lessons you’ve finished, and your place in unfinished ones",
    why: "To show your progress through each course and where to pick up.",
    when: "now",
  },
  {
    item: "Review cards, review history and practice scores",
    why: "To schedule your Daily Review and show your personal bests.",
    when: "now",
  },
  {
    item: "Exam and Service Sim results",
    why: "To show what you’ve passed and what to review.",
    when: "now",
  },
  {
    item: "The name you choose for your certificate",
    why: "To print it on your certificate of completion.",
    when: "now",
  },
  {
    item: "Backup and certificate files",
    why: "Created when you choose to save one, and saved or sent where you choose.",
    when: "now",
  },
];

export const policySections: readonly PolicySection[] = [
  {
    id: "who-we-are",
    heading: "Who we are",
    blocks: [
      {
        kind: "paragraph",
        text: `${appConfig.academy.name} (“NCA”) is an app for iPhone and iPad. ${appConfig.academy.disclaimer} In this policy, “we”, “us” and “our” mean CJaraTech, ${appConfig.academy.name}, and the site owners, operators and creators of either one.`,
      },
      {
        kind: "paragraph",
        text: "This policy applies to the NCA app. It does not cover the NCA website, the Bartender’s Academy website or general browsing of CJaraTech.",
      },
      {
        kind: "paragraph",
        text: "This policy describes how the app works as of the date above. It is not a promise that the app will always work this way. If you do not agree with it, please do not use the app.",
      },
    ],
  },
  {
    id: "your-device",
    heading: "What the app stores on your device",
    blocks: [
      {
        kind: "paragraph",
        text: "NCA keeps a small amount of information in the app’s own storage so it works the way you left it. The app is not designed to send these records to us. You may choose to include information in feedback or a support message.",
      },
      {
        kind: "paragraph",
        text: "Your device may include the app’s records in its own backups, such as iCloud or computer backups, depending on your settings. Apple or whoever provides that backup handles those copies.",
      },
      {
        kind: "paragraph",
        text: "Backup files you save from NCA are not encrypted or password-protected by the app. Anyone who can open one may be able to read it, including the name on your certificate. You are responsible for where you keep these files and who you share them with.",
      },
    ],
  },
  {
    id: "keeping-and-deleting",
    heading: "Keeping and deleting information",
    blocks: [
      {
        kind: "paragraph",
        text: "The app’s records stay in its storage until you erase them, delete the app, or your device removes them. You can erase your progress, saved specs, bar and certificate in Settings, and you can delete the app to remove its storage from your device.",
      },
      {
        kind: "paragraph",
        text: "Copies in device backups, and any files you saved or shared, are separate. They may remain until you delete them yourself. We cannot recover records that are lost or erased.",
      },
    ],
  },
  {
    id: "others",
    heading: "Information others may process",
    blocks: [
      {
        kind: "paragraph",
        text: "Apple distributes the app through the App Store and TestFlight. For App Store releases, the usage and crash information made available to us depends on Apple’s sharing settings and privacy practices.",
      },
      {
        kind: "paragraph",
        text: "If you test a beta version through TestFlight, Apple collects crash logs and usage information and shares them with us, including device and iOS details. Depending on your invitation, this can include your name and email address. Feedback and screenshots you submit through TestFlight are also shared with us.",
      },
      {
        kind: "paragraph",
        text: "We use these reports and feedback to fix problems and improve the app, not for advertising or tracking. Apple handles information under its own privacy policy.",
      },
      {
        kind: "paragraph",
        text: "Some screens link to other websites, such as a recipe’s sources. If you open a link or share a file, the website, app or person you choose handles that information under their own practices. We do not control them and are not responsible for them.",
      },
      {
        kind: "paragraph",
        text: "We may disclose information we hold if the law requires it, or to protect our rights, safety or property or those of others.",
      },
    ],
  },
  {
    id: "no-third-party-tracking",
    heading: "Analytics, advertising and tracking",
    blocks: [
      {
        kind: "paragraph",
        text: "NCA does not currently include analytics, advertising networks or social media tracking. We do not sell personal information or share it for advertising. If this changes, we will update this policy.",
      },
    ],
  },
  {
    id: "age",
    heading: "Age and children",
    blocks: [
      {
        kind: "paragraph",
        text: "NCA is bartending training for adults of legal drinking age (21 or older in the United States). The app asks you to confirm that you are 21 or older before it opens. We do not check your answer, and we do not guarantee that everyone who uses the app is old enough.",
      },
      {
        kind: "paragraph",
        text: "NCA is not directed at children, and we do not knowingly collect personal information from children. If you believe a child has sent us personal information, please contact us so we can review it and delete it as the law requires.",
      },
    ],
  },
  {
    id: "rights",
    heading: "Your privacy rights",
    blocks: [
      {
        kind: "paragraph",
        text: "Depending on where you live, the law may give you rights to access, correct or delete personal information, or to limit how it is used. Because the app’s records are on your device, you can view and erase them there.",
      },
      {
        kind: "paragraph",
        text: "If you sent us information through feedback or a support message, contact us to ask about it or to request that we delete it. We will respond as the law that applies requires.",
      },
    ],
  },
  {
    id: "no-guarantees",
    heading: "No guarantees",
    blocks: [
      {
        kind: "paragraph",
        text: "We attempt to prevent information from being lost, leaked, or accessed without permission. Even so, no app, device, storage method or way of sending information is completely secure, and our attempts may not prevent every problem. We do not promise or guarantee that your information will stay private, that it will not be lost, or that it will not be accessed, disclosed, changed or destroyed without permission.",
      },
      {
        kind: "paragraph",
        text: "To the fullest extent the law allows, the app is provided “as is” and “as available”, without warranties of any kind, express or implied, including any warranty about privacy, security or the safekeeping of information. You use the app at your own risk.",
      },
      {
        kind: "paragraph",
        text: "You are responsible for protecting your device, passcode, accounts and backups. Please do not put sensitive information in the app.",
      },
    ],
  },
  {
    id: "limits",
    heading: "Limits on our responsibility",
    blocks: [
      {
        kind: "paragraph",
        text: "To the fullest extent the law allows, CJaraTech, National Cocktail Academy, and their site owners, operators and creators are not liable for any loss or damage, whether direct, indirect, incidental, special or consequential, that results from information being accessed, disclosed, changed, lost or destroyed. This includes loss or damage connected with:",
      },
      {
        kind: "list",
        items: [
          "a lost, stolen, shared, damaged or compromised device or account",
          "device backups, and files you save or share",
          "Apple or any other company, service or website",
          "software errors, malware, hacking or other events outside our reasonable control",
        ],
      },
      {
        kind: "paragraph",
        text: "Some places do not allow certain limits, so parts of this section may not apply to you. Nothing in this policy takes away rights, or limits responsibility, that the law does not allow to be taken away or limited.",
      },
    ],
  },
  {
    id: "changes",
    heading: "Changes to this policy",
    blocks: [
      {
        kind: "paragraph",
        text: "We may update this policy at any time. We will post the new version on this page and change the “Last updated” date. Where the law requires more notice, or your consent, we will provide or ask for it.",
      },
    ],
  },
  {
    id: "contact",
    heading: "Contact",
    blocks: [
      {
        kind: "link",
        before: "Questions about this policy or about NCA? ",
        link: { label: "Get in touch here", href: appConfig.academy.contactUrl },
        after: ".",
      },
      {
        kind: "paragraph",
        text: "If you contact us, we receive your message and any contact details or attachments you include. Companies that provide our email or website may process it for us. We use it to respond and fix problems, and keep it for as long as we reasonably need it for that or to meet legal obligations. We attempt to prevent others from seeing it without permission, but we cannot guarantee that. Please do not send passwords or other sensitive information.",
      },
    ],
  },
];
