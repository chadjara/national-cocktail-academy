import { AGE_CONFIRMATION_KEY, minimumAge } from "./age-confirmation";
import { TERMS_ACCEPTANCE_KEY, termsVersion } from "./terms-acceptance";

/**
 * What index.html shows before React takes over. It's one file for every
 * screen, so it holds the age check, the Terms of Use and a first look at the two screens that
 * lead with pictures, Today and the Library, all hidden until this script says
 * which one is opening (see HydrateFallback in root.tsx). Any other screen
 * opens on a blank page.
 *
 * Today's picture depends on the student's next lesson, so the last one shown
 * is remembered, and the app opens on it at once.
 */
const PICTURE_KEY = "academy.start-picture";

/** The first lesson's picture, for a new student. */
const FIRST_PICTURE = "/images/scenes/bar-tools.webp";

/** The first drinks in the Library, in order. start-page.test.ts keeps them right. */
export const FIRST_DRINKS = [
  "alexander",
  "americano",
  "angel-face",
  "aviation",
  "bees-knees",
  "bellini",
] as const;

/** The same rules as isAgeConfirmed and isTermsAccepted, for index.html. start-page.test.ts holds them together. */
const askTerms = `try{t=localStorage.getItem("${TERMS_ACCEPTANCE_KEY}")}catch(e){}if(!/^\\d{4}-\\d{2}-\\d{2} \\d{4}-\\d{2}-\\d{2}$/.test(t||"")||t.slice(0,10)<"${termsVersion}")w="terms";`;
const askAge =
  minimumAge === undefined
    ? ""
    : `try{a=localStorage.getItem("${AGE_CONFIRMATION_KEY}")}catch(e){}if(!(/^\\d{2} \\d{4}-\\d{2}-\\d{2}$/.test(a||"")&&parseInt(a,10)>=${String(minimumAge)}))w="age";`;

/** Inlined into <head>. Its hash is added to the CSP at build time. */
export const startPageBootScript = `(function(){var d=document.documentElement,p=location.pathname,w,a,s,t;if(p==="/library")w="library";if(p==="/"||p==="/index.html"){w="today";try{s=localStorage.getItem("${PICTURE_KEY}")}catch(e){}if(!s||!/^\\/images\\/[a-z0-9\\/-]+\\.webp$/.test(s))s="${FIRST_PICTURE}";d.style.setProperty("--start-picture","url("+s+")")}if(p!=="/privacy"&&p!=="/terms"){${askTerms}${askAge}}if(w)d.setAttribute("data-start",w)})();`;

/** The picture Today opened on, or will next time. */
export function startPicture(): string {
  try {
    return localStorage.getItem(PICTURE_KEY) ?? FIRST_PICTURE;
  } catch {
    return FIRST_PICTURE;
  }
}

export function rememberStartPicture(image: string): void {
  document.documentElement.style.setProperty("--start-picture", `url(${image})`);
  try {
    localStorage.setItem(PICTURE_KEY, image);
  } catch {
    // Without storage the app still opens, on the first lesson's picture.
  }
}
