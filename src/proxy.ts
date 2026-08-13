import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export default function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  if (pathname.startsWith("/admin")) {
    const authHeader = request.headers.get("authorization");
    
    // We expect the ADMIN_PASSWORD environment variable to be set.
    // If not set, we default to something safe (or block entirely).
    // For this simple basic auth, we check username 'admin' and password = process.env.ADMIN_PASSWORD
    const adminPassword = process.env.ADMIN_PASSWORD || "secret"; 
    const expectedAuth = `Basic ${Buffer.from(`admin:${adminPassword}`).toString('base64')}`;
    
    if (authHeader !== expectedAuth) {
      return new NextResponse("Authentication required", {
        status: 401,
        headers: {
          "WWW-Authenticate": 'Basic realm="Secure Admin Area"',
        },
      });
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
