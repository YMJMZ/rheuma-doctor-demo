import { NextRequest, NextResponse } from "next/server";

// 仅合作者可访问：HTTP Basic Auth（Edge Middleware，Vercel 免费即可）。
// 在 Vercel Settings → Environment Variables 配 BASIC_AUTH_USER / BASIC_AUTH_PASS。
// 两者任一为空 → 不拦截（本地开发方便）。
export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};

export function middleware(req: NextRequest) {
  const user = process.env.BASIC_AUTH_USER;
  const pass = process.env.BASIC_AUTH_PASS;
  if (!user || !pass) return NextResponse.next();

  const header = req.headers.get("authorization");
  if (header) {
    const [scheme, encoded] = header.split(" ");
    if (scheme === "Basic" && encoded) {
      const decoded = atob(encoded);
      const idx = decoded.indexOf(":");
      const u = decoded.slice(0, idx);
      const p = decoded.slice(idx + 1);
      if (u === user && p === pass) return NextResponse.next();
    }
  }
  return new NextResponse("需要授权", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="Rheuma Doctor Demo", charset="UTF-8"' },
  });
}
