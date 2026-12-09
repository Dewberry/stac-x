import localFont from "next/font/local";

/**
 * Bricolage Grotesque carries the headings and the large figures,
 * Instrument Sans the body and controls, DM Mono the identifiers: site
 * numbers, S3 keys, HUCs. Bricolage is loaded as a variable font with its
 * optical size axis, so a 44px headline gets the tighter display cut and a
 * 13px group label the wider text cut, without any CSS asking for it.
 *
 * The files are in src/fonts (latin subset, from the Fontsource builds of
 * the Google Fonts releases, each under the license beside it) instead of
 * being fetched by next/font/google, so a build needs nothing from Google.
 * Fetching them failed inside Docker on a network that inspects TLS.
 *
 * They're loaded here rather than in the root layout because global-error
 * renders its own <html> and needs the same three.
 */
const display = localFont({
  src: "../fonts/bricolage-grotesque-latin-opsz-normal.woff2",
  weight: "200 800",
  variable: "--sx-display-loaded",
  display: "swap",
});

const sans = localFont({
  src: "../fonts/instrument-sans-latin-wght-normal.woff2",
  weight: "400 700",
  variable: "--ffx-sans-loaded",
  display: "swap",
});

const mono = localFont({
  src: [
    { path: "../fonts/dm-mono-latin-400-normal.woff2", weight: "400" },
    { path: "../fonts/dm-mono-latin-500-normal.woff2", weight: "500" },
  ],
  variable: "--ffx-mono-loaded",
  display: "swap",
  // The default fallback is sized against Arial, which is no stand-in for
  // a monospace face.
  adjustFontFallback: false,
});

/** The classes that put all three fonts' variables on <html>. */
export const fontVars = `${display.variable} ${sans.variable} ${mono.variable}`;
