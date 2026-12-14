import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  matcher: ["/((?!api|_next|_vercel|media|sw.js|offline.html|manifest.webmanifest|icon|apple-icon|og.jpg|robots.txt|sitemap.xml|.*\\..*).*)"],
};
