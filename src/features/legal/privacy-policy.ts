import { appConfig } from "~/config/app.config";

import type { LegalSection } from "./legal-text";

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

export const policySummary: readonly string[] = [
  "NCA currently has no accounts, in-app analytics, advertising or tracking.",
  "NCA is designed to store your saved specs, bar inventory, preferences and training records on your device, not to send them to us.",
  "If you test a beta version, share a file or contact us, some information does leave your device. This policy explains how.",
  "We attempt to prevent leaks and loss, but no app, device or service is completely secure. We do not guarantee the privacy or security of your information. Please read “No guarantees” and “Limits on our responsibility” below.",
];

export type StoredItem = { item: string; why: string };

export const storedOnDevice: readonly StoredItem[] = [
  {
    item: "That you confirmed your age, and the date",
    why: "So the app does not ask you every time. A “No” is not saved.",
  },
  {
    item: "That you accepted the Terms of Use, which version, and the date",
    why: "So the app does not ask you every time.",
  },
  { item: "Saved specs", why: "So your favorites are there when you open the app." },
  { item: "Bottles marked in My Bar", why: "To show what you can make and what to buy next." },
  {
    item: "Units (oz or ml), theme, and the last picture shown on the Today screen",
    why: "To remember your display preferences and open the app smoothly.",
  },
  {
    item: "Lessons you’ve finished, and your place in unfinished ones",
    why: "To show your progress through each course and where to pick up.",
  },
  {
    item: "Review cards, review history and practice scores",
    why: "To schedule your Daily Review and show your personal bests.",
  },
  { item: "Exam and Service Sim results", why: "To show what you’ve passed and what to review." },
  {
    item: "The name you choose for your certificate, with its number and date",
    why: "To print them on your certificate of completion.",
  },
  {
    item: "Copies of backup and certificate files",
    why: "Made when you choose to save one, so it can be passed to the place you pick.",
  },
];

export const policySections: readonly LegalSection[] = [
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
        text: "This policy applies to the NCA app, and to messages and feedback about NCA that you send us. It does not cover the NCA website, the Bartender’s Academy website or general browsing of CJaraTech.",
      },
      {
        kind: "paragraph",
        text: "This policy describes how the app works as of the date above. It is not a promise that the app will always work this way. If you do not agree with it, please do not use the app. The app’s Terms of Use also apply.",
      },
    ],
  },
  {
    id: "your-device",
    heading: "What the app stores on your device",
    blocks: [
      {
        kind: "paragraph",
        text: "NCA keeps a small amount of information in the app’s own storage so it works the way you left it. Many of these records include dates and times. The app is not designed to send these records to us.",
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
        text: "The app’s records stay in its storage until you erase them, delete the app, or your device removes them.",
      },
      {
        kind: "paragraph",
        text: "“Erase all progress” in Settings is designed to clear your lessons, reviews, scores, exam results, certificate, saved specs and My Bar. It does not clear your age confirmation, your acceptance of the Terms of Use, units, theme or the last Today picture. It also does not clear copies of backup or certificate files that the app made when you saved them. Those copies may stay in the app’s temporary storage until your device removes them or you delete the app.",
      },
      {
        kind: "paragraph",
        text: "Copies in device backups, and any files you saved or shared, are separate. They may remain after you erase your progress or delete the app, until you delete them yourself. We cannot recover records that are lost or erased.",
      },
    ],
  },
  {
    id: "reaches-us",
    heading: "Information that can reach us",
    blocks: [
      {
        kind: "paragraph",
        text: "As of the date above, information about you can reach us in these ways:",
      },
      {
        kind: "list",
        items: [
          "TestFlight. If you test a beta version, Apple collects crash and usage information and shares it with us. This can include your device model, iOS version, language, and how often you installed or opened the app. If we invited you by email, it can include your name and email address.",
          "TestFlight feedback. If you send feedback, we receive your comments and screenshots, along with details such as your time zone, carrier, connection type, battery level and free storage.",
          "The App Store. Apple may give us usage and crash information, depending on your sharing settings and Apple’s practices. Reviews you post there are public.",
          "Messages. If you contact us, we receive what you send. The contact page is on the CJaraTech website. It lets you choose to include your name, email address, a photo, a voice note, your location, and basic details about your browser.",
        ],
      },
      {
        kind: "paragraph",
        text: "We use this information to respond to you, fix problems, improve the app, protect our rights and meet legal obligations. We do not use it for advertising or tracking.",
      },
      {
        kind: "paragraph",
        text: "We keep it for as long as we reasonably need it for those purposes. Apple, and companies that provide our email or website, may keep their own copies for longer.",
      },
      { kind: "paragraph", text: "Please do not send passwords or other sensitive information." },
    ],
  },
  {
    id: "others",
    heading: "Information others may process",
    blocks: [
      {
        kind: "paragraph",
        text: "Apple distributes the app and handles information under its own privacy policy. Companies that provide our email or website may process messages you send us. They may do this in the United States or other countries.",
      },
      {
        kind: "paragraph",
        text: "The CJaraTech website, including its contact page, is separate from the app. It uses Cloudflare Web Analytics to measure visits and page performance.",
      },
      {
        kind: "paragraph",
        text: "Some screens link to other websites, such as a recipe’s sources. If you open a link, or share a recipe or file, the website, app or person you choose handles that information under their own practices.",
      },
      {
        kind: "paragraph",
        text: "We do not control these companies, websites, apps or people, and are not responsible for what they do with information.",
      },
      {
        kind: "paragraph",
        text: "We may disclose information we hold if the law requires it, or to protect our rights, safety or property or those of others. We may also transfer it if NCA or CJaraTech changes ownership.",
      },
    ],
  },
  {
    id: "no-third-party-tracking",
    heading: "Analytics, advertising and tracking",
    blocks: [
      {
        kind: "paragraph",
        text: "As of the date above, NCA does not include analytics, advertising networks or social media tracking, and we do not sell personal information or share it for advertising. Because the app does not track you across other apps or websites, it does not respond to “Do Not Track” signals.",
      },
    ],
  },
  {
    id: "age",
    heading: "Age and children",
    blocks: [
      {
        kind: "paragraph",
        text: "NCA is bartending training for adults of legal drinking age (21 or older in the United States). The app asks you to confirm that you are 21 or older before you can use it. We do not check your answer, and we do not guarantee that everyone who uses the app is old enough.",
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
        text: "Depending on where you live, the law may give you rights to access, correct or delete personal information, or to limit how it is used. The app’s records are on your device, where you can view many of them, save them all to a backup file, or erase them as described above.",
      },
      {
        kind: "paragraph",
        text: "If you sent us information through feedback or a message, you can contact us to ask about it, to ask us to delete it, or to withdraw your consent. We handle requests as the law that applies requires, and we may need to confirm who you are first. You can leave the beta by choosing Stop Testing for NCA in the TestFlight app.",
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
        text: "To the fullest extent the law allows, CJaraTech, National Cocktail Academy, and their site owners, operators and creators are not liable for any loss or damage, whether direct, indirect, incidental, special, consequential or punitive, that results from information being accessed, disclosed, changed, lost or destroyed. This applies whatever the legal basis of the claim, including contract and negligence, and even if we knew the loss was possible. It includes loss or damage connected with:",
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
        text: "If the law does not allow us to exclude liability completely, our total liability is limited, to the fullest extent the law allows, to the amount you paid us for the app in the 12 months before the claim.",
      },
      {
        kind: "paragraph",
        text: "Some places do not allow certain limits, so parts of this section may not apply to you. Nothing in this policy takes away rights, or limits responsibility, that the law does not allow to be taken away or limited. If part of this policy cannot be enforced, the rest still applies.",
      },
    ],
  },
  {
    id: "changes",
    heading: "Changes to this policy",
    blocks: [
      {
        kind: "paragraph",
        text: "We may change the app or this policy at any time. Changes to this policy are posted on this page with a new “Last updated” date, and apply from that date unless the law requires something else.",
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
        text: "We attempt to prevent others from seeing your message without permission, but we cannot guarantee that. We also cannot guarantee a reply.",
      },
    ],
  },
];
