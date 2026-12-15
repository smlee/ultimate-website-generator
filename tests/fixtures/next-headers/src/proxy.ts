import createMiddleware from "next-intl/middleware";

// Locale routing only: this file sets no response headers.
export default createMiddleware({ locales: ["en", "es"], defaultLocale: "en", localePrefix: "always" });

export const config = { matcher: ["/((?!api|_next|.*\\.).*)"] };
