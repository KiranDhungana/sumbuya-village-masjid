import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { login, createSession, SESSION_COOKIE_NAME } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json(
        {
          success: false,
          error: "Email and password are required",
        },
        { status: 400 }
      );
    }

    const isValid = login(email, password);

    if (!isValid) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid email or password",
        },
        { status: 401 }
      );
    }

    // Create session token
    const sessionToken = createSession();
    const cookieStore = await cookies();
    
    // Check if HTTPS is being used (for secure cookie flag)
    // Use environment variable USE_HTTPS if set, otherwise check request URL
    const useHttps = process.env.USE_HTTPS === "true" || 
                     (typeof request.url !== "undefined" && request.url.startsWith("https://"));
    
    // Set cookie (expires in 24 hours)
    cookieStore.set(SESSION_COOKIE_NAME, sessionToken, {
      httpOnly: true,
      secure: useHttps, // Only use secure flag if HTTPS is actually available
      sameSite: "lax",
      maxAge: 24 * 60 * 60, // 24 hours
      path: "/",
    });

    return NextResponse.json({
      success: true,
      message: "Login successful",
    });
  } catch (error) {
    console.error("Error during login:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to login",
      },
      { status: 500 }
    );
  }
}
