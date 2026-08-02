import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Protected routes that require authentication
const protectedPrefixes = ["/mahasiswa", "/dosen", "/kaprodi", "/admin"];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Check if route needs protection
  const isProtected = protectedPrefixes.some((prefix) =>
    pathname.startsWith(prefix)
  );

  if (isProtected) {
    const token = request.cookies.get("auth_token")?.value;
    const userRole = request.cookies.get("user_role")?.value;

    // If no token, redirect to login
    if (!token) {
      return NextResponse.redirect(new URL("/login", request.url));
    }

    // Role-based protection: check if trying to access another role's dashboard
    if (userRole) {
      // Find the prefix they are trying to access
      const requestedPrefix = protectedPrefixes.find((p) => pathname.startsWith(p));
      
      // If the prefix doesn't match their role (e.g. userRole='mahasiswa', prefix='/admin')
      if (requestedPrefix && requestedPrefix !== `/${userRole}`) {
        // Redirect them to their own dashboard
        return NextResponse.redirect(new URL(`/${userRole}/dashboard`, request.url));
      }
    }
  }

  // Prevent logged-in users from accessing the login page again
  if (pathname === "/login") {
    const token = request.cookies.get("auth_token")?.value;
    const userRole = request.cookies.get("user_role")?.value;
    
    if (token && userRole) {
      return NextResponse.redirect(new URL(`/${userRole}/dashboard`, request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, sitemap.xml, robots.txt (metadata files)
     */
    "/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)",
  ],
};
