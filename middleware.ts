import { NextRequest, NextResponse } from "next/server"

const PROTECTED_PREFIXES = ["/dashboard", "/vault", "/group"]

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl
  const isProtected = PROTECTED_PREFIXES.some((p) => pathname.startsWith(p))
  if (!isProtected) return NextResponse.next()

  // Privy sets a session cookie on authenticated users
  const privyToken =
    req.cookies.get("privy-token") ?? req.cookies.get("privy-session")

  if (!privyToken) {
    const loginUrl = new URL("/", req.url)
    loginUrl.searchParams.set("redirect", pathname)
    return NextResponse.redirect(loginUrl)
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/dashboard/:path*", "/vault/:path*", "/group/:path*"],
}
