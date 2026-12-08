
import { NextRequest, NextResponse } from "next/server";
import { verifyToken } from "@/lib/auth";

export async function proxy(request: NextRequest) {
  const token = request.cookies.get("auth_token")?.value;

  // No token
  if (!token) {
    return handleUnauthenticated(request);
  }

  // Validate JWT
  const payload = await verifyToken(token);

  // Invalid or expired token
  if (!payload || typeof payload.userId !== "string") {
    return handleUnauthenticated(request);
  }

  // Authenticated
  return NextResponse.next();
}

function handleUnauthenticated(request: NextRequest) {
  const isApiRequest = request.nextUrl.pathname.startsWith("/api/");

  if (isApiRequest) {
    return NextResponse.json(
      { message: "Unauthorized. Please log in." },
      { status: 401 }
    );
  }

  const loginUrl = new URL("/login", request.url);

  loginUrl.searchParams.set(
    "from",
    request.nextUrl.pathname + request.nextUrl.search
  );

  const response = NextResponse.redirect(loginUrl);
  response.cookies.delete("auth_token");

  return response;
}

export const config = {
  matcher: [
    "/((?!login|register|api/auth|api/webhooks|_next/static|_next/image|favicon.ico).*)",
  ],
};
