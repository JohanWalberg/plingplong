import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

/** Sends / to the visitor's language and keeps the locale cookie. */
export default createMiddleware(routing);

export const config = {
  // Skip Next internals, API routes and static assets.
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
