import { appConfig } from "~/config/app.config";

import type { LegalSection } from "./legal-text";

/**
 * The Terms of Use, as data. The student accepts them once, before the app
 * opens (terms-check.tsx). They live in the app; there's no copy on the web.
 *
 * Any change in meaning needs a new `terms.version` in app.config.ts, which
 * asks everyone to accept again. They promise nothing, like the privacy policy
 * (terms-of-use.test.ts checks).
 */

export const termsLastUpdated = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "long",
  timeZone: "UTC",
}).format(new Date(`${appConfig.terms.version}T00:00:00Z`));

/** Also shown on the screen where the student accepts. */
export const termsSummary: readonly string[] = [
  "NCA is training. It does not replace the law, your employer’s rules, or any license or certification you need.",
  "It can contain mistakes. Check recipes, allergens and local rules yourself.",
  "You are responsible for how you serve and drink alcohol.",
  "The app comes with no guarantees, and our responsibility to you is limited.",
];

export const termsSections: readonly LegalSection[] = [
  {
    id: "agreement",
    heading: "Your agreement with us",
    blocks: [
      {
        kind: "paragraph",
        text: `These Terms of Use (“Terms”) are an agreement about the ${appConfig.academy.name} (“NCA”) app between you and us. “We”, “us” and “our” mean CJaraTech, ${appConfig.academy.name}, and the site owners, operators and creators of either one.`,
      },
      {
        kind: "paragraph",
        text: "By tapping “I agree to the Terms of Use”, you accept these Terms. If you do not agree, please do not use the app.",
      },
    ],
  },
  {
    id: "who-can-use",
    heading: "Who can use the app",
    blocks: [
      {
        kind: "paragraph",
        text: "You must be 21 or older, and old enough to drink alcohol where you live. You confirm that the answer you gave about your age is true. We do not check it.",
      },
    ],
  },
  {
    id: "training",
    heading: "Training, not a license or advice",
    blocks: [
      {
        kind: "paragraph",
        text: `${appConfig.academy.disclaimer} It is general education. It is not legal, medical, food safety or other professional advice.`,
      },
      {
        kind: "paragraph",
        text: "The Certificate of Completion shows that someone finished the lessons and tests in this app. It is not a license, permit, academic credential or alcohol server certification, and we do not check who earned it. It may not be accepted by an employer or a government agency. We do not promise that using the app will lead to a job, a raise or any other result.",
      },
    ],
  },
  {
    id: "alcohol-and-safety",
    heading: "Alcohol, food and safety",
    blocks: [
      {
        kind: "paragraph",
        text: "You are responsible for what you make, serve and drink, and for following the law and your employer’s rules. This includes:",
      },
      {
        kind: "list",
        items: [
          "having any license, permit or certification you need",
          "checking ID, and refusing service when the law requires it",
          "checking ingredients and labels for allergens, and handling raw ingredients such as egg safely",
          "using glass, knives and other tools safely",
          "drinking responsibly, and not driving after drinking",
        ],
      },
      {
        kind: "paragraph",
        text: "Alcohol can harm your health and other people. If the app and the law, a label, a health professional or your employer’s safety rules disagree, do not rely on the app.",
      },
    ],
  },
  {
    id: "mistakes",
    heading: "Mistakes and changes in the app",
    blocks: [
      {
        kind: "paragraph",
        text: "Recipes, lessons, pictures, answers and other content may be wrong, incomplete or out of date, and bars do things differently. Laws vary by place and change. Check anything important yourself before you rely on it.",
      },
      {
        kind: "paragraph",
        text: "We may change, pause or stop offering the app or any part of it at any time. We are not required to provide updates or support.",
      },
    ],
  },
  {
    id: "using",
    heading: "Using the app",
    blocks: [
      {
        kind: "paragraph",
        text: "Apple’s standard license agreement for apps also covers your use of NCA. You may use the app for your own learning. Please do not sell or republish its content, use it to break the law, or change a certificate or present it as something it is not. Some pictures belong to other people and are used under the licenses listed in Photo credits.",
      },
      {
        kind: "paragraph",
        text: "Your progress is kept on your device, and we cannot recover it if it is lost. You are responsible for making your own backups.",
      },
      {
        kind: "link",
        before: "How the app handles information is described in the ",
        link: { label: "Privacy Policy", href: "/privacy" },
        after: ".",
      },
      {
        kind: "paragraph",
        text: "Apple and the websites the app links to are separate from us. We do not control them and are not responsible for them. Apple is not responsible for NCA or for supporting it.",
      },
    ],
  },
  {
    id: "no-guarantees",
    heading: "No guarantees",
    blocks: [
      {
        kind: "paragraph",
        text: "To the fullest extent the law allows, the app is provided “as is” and “as available”, without warranties of any kind, express or implied. This includes any warranty of accuracy, merchantability, fitness for a particular purpose, non-infringement, privacy or security, or that the app will work without interruptions or errors. You use the app at your own risk.",
      },
    ],
  },
  {
    id: "limits",
    heading: "Limits on our responsibility",
    blocks: [
      {
        kind: "paragraph",
        text: `To the fullest extent the law allows, CJaraTech, ${appConfig.academy.name}, and their site owners, operators and creators are not liable for any injury, illness, loss or damage, whether direct, indirect, incidental, special, consequential or punitive, that results from the app or from using or relying on it. This applies whatever the legal basis of the claim, including contract and negligence, and even if we knew the loss was possible. It includes loss or damage connected with:`,
      },
      {
        kind: "list",
        items: [
          "serving, selling or drinking alcohol, or what someone does after drinking",
          "allergies, ingredients, food handling, or broken glass and tools",
          "mistakes in recipes, lessons or other content",
          "a job, license, fine or legal claim",
          "lost progress, certificates or other information",
        ],
      },
      {
        kind: "paragraph",
        text: "If the law does not allow us to exclude liability completely, our total liability is limited, to the fullest extent the law allows, to the amount you paid us for the app in the 12 months before the claim.",
      },
      {
        kind: "paragraph",
        text: "Some places do not allow certain limits, so parts of these Terms may not apply to you. Nothing in these Terms takes away rights, or limits responsibility, that the law does not allow to be taken away or limited.",
      },
    ],
  },
  {
    id: "claims-by-others",
    heading: "Claims by other people",
    blocks: [
      {
        kind: "paragraph",
        text: "If someone makes a claim against us because you broke these Terms or the law, or because of how you served alcohol, you agree to cover our reasonable losses and costs, including legal fees, to the fullest extent the law allows. This does not apply to the part of a claim that we caused.",
      },
    ],
  },
  {
    id: "changes",
    heading: "Changes to these Terms",
    blocks: [
      {
        kind: "paragraph",
        text: "We may change these Terms at any time. A new version comes with an update to the app and has a new “Last updated” date. The app may ask you to accept it before you continue.",
      },
    ],
  },
  {
    id: "general",
    heading: "Other terms",
    blocks: [
      {
        kind: "paragraph",
        text: "If part of these Terms cannot be enforced, the rest still applies. If we do not enforce something right away, we can still enforce it later.",
      },
    ],
  },
  {
    id: "contact",
    heading: "Contact",
    blocks: [
      {
        kind: "link",
        before: "Questions about these Terms? ",
        link: { label: "Get in touch here", href: appConfig.academy.contactUrl },
        after: ". We cannot guarantee a reply.",
      },
    ],
  },
];
