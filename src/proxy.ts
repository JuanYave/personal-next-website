import {NextRequest, NextResponse} from "next/server";

export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const query = url.searchParams.get("language");
  const preferred = query ?? request.cookies.get("language")?.value;
  const lang = preferred === "en" ? "en" : "es";
  url.pathname = "/" + lang + (url.pathname === "/" ? "" : url.pathname);
  url.searchParams.delete("language");
  return NextResponse.redirect(url);
}

export const config = { matcher: ["/", "/resume", "/blog/:path*"] };
