/**
 * Inlined into <head>: marks the document when the app opens on Today, so the
 * page that loads before React can show Today's frame straight from the HTML
 * (see HydrateFallback in root.tsx). Every other screen opens on a blank page.
 * Its hash is added to the CSP at build time.
 */
export const startPageBootScript = `(function(){var p=location.pathname;if(p==="/"||p==="/index.html")document.documentElement.setAttribute("data-start","today")})();`;
