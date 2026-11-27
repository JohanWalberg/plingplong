/** Where the site lives, for anything that prints or links to it. */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

/** The bare host for print: the origin is www.plingplong.se, but people read plingplong.se. */
export const SITE_HOST = new URL(SITE_URL).host.replace(/^www\./, "");
