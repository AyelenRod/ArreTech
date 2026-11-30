import { NextResponse, type NextRequest } from "next/server";
import { COOKIE_TOKEN, esTokenVigente, RUTA_LOGIN } from "@/lib/auth/token";

export function proxy(solicitud: NextRequest) {
  if (solicitud.nextUrl.pathname === RUTA_LOGIN || esTokenVigente(solicitud.cookies.get(COOKIE_TOKEN)?.value)) {
    return NextResponse.next();
  }
  return NextResponse.redirect(new URL(RUTA_LOGIN, solicitud.url));
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|.*\\.(?:ico|png|jpg|svg)$).*)"],
};
