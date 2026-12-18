import { NextResponse } from 'next/server';
import { getSessionCookie } from 'better-auth/cookies';

export function proxy(request) {
  const { pathname } = request.nextUrl;

  // Shudhu cookie ache kina dekhi. Asol role check dashboard layout e hoy
  if (!getSessionCookie(request)) {
    const url = new URL('/login', request.url);
    url.searchParams.set('redirect', pathname);
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = { matcher: ['/dashboard/:path*', '/payment/:path*'] };