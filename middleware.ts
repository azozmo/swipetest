// middleware.ts
import createMiddleware from "next-intl/middleware";
import { NextRequest, NextResponse } from "next/server";
import { routing } from "./i18n/routing";
import { auth } from "./auth";

// Create the next-intl middleware
const intlMiddleware = createMiddleware(routing);

const publicRoutes = [
  "/sign-in",
  "/sign-up",
  "/send-otp",
  "/reset-password",
  "/forget-password",
  "/verify-otp",
];

// Routes that require authentication
const protectedRoutes = ["/", "/dashboard", "/profile"];

export default async function middleware(req: NextRequest) {
  // Skip middleware for Next.js internals, API routes, and public files
  const PUBLIC_FILE = /\.(.*)$/;

  if (
    req.nextUrl.pathname.startsWith("/_next") ||
    req.nextUrl.pathname.startsWith("/_vercel") ||
    req.nextUrl.pathname.includes("/api/") ||
    req.nextUrl.pathname.includes("/trpc/") ||
    PUBLIC_FILE.test(req.nextUrl.pathname)
  ) {
    return NextResponse.next();
  }

  const path = req.nextUrl.pathname;
  const pathSegments = path.split("/").filter(Boolean);
  const locale = pathSegments[0] || "en";

  // Get the path without locale
  const pathWithoutLocale =
    pathSegments.length > 1 ? "/" + pathSegments.slice(1).join("/") : "/";

  const session = await auth();

  // Check if it's a public route
  const isPublicRoute = publicRoutes.some(
    (route) =>
      pathWithoutLocale === route || pathWithoutLocale.startsWith(route + "/")
  );

  // Check if it's a protected route
  const isProtectedRoute = protectedRoutes.some(
    (route) =>
      pathWithoutLocale === route || pathWithoutLocale.startsWith(route + "/")
  );

  // Redirect to sign-in if accessing protected route without session
  if (isProtectedRoute && !session?.user) {
    const signInUrl = new URL(`/${locale}/sign-in`, req.url);
    return NextResponse.redirect(signInUrl);
  }

  // Redirect to profile if accessing public route with session
  if (isPublicRoute && session?.user) {
    const profileUrl = new URL(`/${locale}/profile`, req.url);
    return NextResponse.redirect(profileUrl);
  }

  // Use next-intl middleware for all other requests
  return intlMiddleware(req);
}

export const config = {
  // Match all pathnames except for
  // - API routes
  // - _next (Next.js internals)
  // - _vercel (Vercel internals)
  // - files with extensions (e.g. .png, .jpg, etc.)
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
