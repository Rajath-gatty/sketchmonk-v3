// Short-lived pass to /thank-you. A form's Server Action grants it after a
// successful submission (grant-access.ts) and proxy.ts checks it, so the page
// can't be opened directly or bookmarked. It expires a minute after it's set.
export const THANK_YOU_COOKIE = "sm_thank_you";
export const THANK_YOU_PATH = "/thank-you";
// Set by proxy.ts for the page, which can't read the cookie once it's consumed.
export const THANK_YOU_SOURCE_HEADER = "x-thank-you-source";

export const THANK_YOU_SOURCES = ["contact", "php2shell"] as const;
export type ThankYouSource = (typeof THANK_YOU_SOURCES)[number];

export function isThankYouSource(value: unknown): value is ThankYouSource {
  return THANK_YOU_SOURCES.includes(value as ThankYouSource);
}
