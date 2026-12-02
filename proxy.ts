import { NextResponse, type NextRequest } from "next/server";
import { esRutaPermitida, rutaInicial } from "@/config/navigation";
import { COOKIE_TOKEN, esTokenVigente, obtenerRolToken, RUTA_LOGIN } from "@/lib/auth/token";

export function proxy(solicitud: NextRequest) {
  const { pathname } = solicitud.nextUrl;
  if (pathname === RUTA_LOGIN) return NextResponse.next();

  const token = solicitud.cookies.get(COOKIE_TOKEN)?.value;
  if (!token || !esTokenVigente(token)) {
    return NextResponse.redirect(new URL(RUTA_LOGIN, solicitud.url));
  }
  if (!esRutaPermitida(pathname, obtenerRolToken(token))) {
    return NextResponse.redirect(new URL(rutaInicial, solicitud.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|.*\\.(?:ico|png|jpg|svg)$).*)"],
};
