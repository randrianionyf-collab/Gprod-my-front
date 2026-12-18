import { NextResponse } from "next/server";
import { auth } from "@/auth";

export default auth((req) => {
  const isLogged = !!req.auth;
  const isLoginPage = req.nextUrl.pathname === "/login";

  if (!isLogged && !isLoginPage) {
    return NextResponse.redirect(new URL("/login", req.nextUrl));
  }

  if (isLogged && isLoginPage) {
    return NextResponse.redirect(new URL("/dashboard", req.nextUrl));
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};