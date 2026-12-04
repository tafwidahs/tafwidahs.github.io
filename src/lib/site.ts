export const SITE_NAME = "Tafwida Hesaputra Suryawan";
export const EMAIL = "tafwidahesaputra@gmail.com";
export const LINKEDIN_URL = "https://linkedin.com/in/tafwidahs";
export const LINKEDIN_LABEL = "linkedin.com/in/tafwidahs";
export const STOCK_WATCHER_URL = "https://t-id-stock-watcher.vercel.app";

/** Public base URL. Set NEXT_PUBLIC_SITE_URL in Vercel once you have a custom domain. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");
