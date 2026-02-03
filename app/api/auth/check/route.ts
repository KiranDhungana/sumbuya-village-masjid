import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { verifySessionToken, SESSION_COOKIE_NAME } from "@/lib/auth";

export async function GET() {
  try {
    const cookieStore = await cookies();
    const sessionToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    
    if (!sessionToken) {
      return NextResponse.json({
        authenticated: false,
      });
    }
    
    const isAuthenticated = verifySessionToken(sessionToken);
    return NextResponse.json({
      authenticated: isAuthenticated,
    });
  } catch (error) {
    return NextResponse.json(
      {
        authenticated: false,
      },
      { status: 500 }
    );
  }
}
