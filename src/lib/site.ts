// One place for the site address, so the page metadata, robots and sitemap agree.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

if (!siteUrl) {
  throw new Error(
    "NEXT_PUBLIC_SITE_URL is not set. Add it to .env.local, or set it in your hosting dashboard.",
  );
}

/** Site address without a trailing slash. */
export const SITE_URL = siteUrl.replace(/\/+$/, "");
