// Admin credentials
export const ADMIN_EMAIL = "admin@gmail.com";
export const ADMIN_PASSWORD = "cbwqynbY984855!";
export const SESSION_COOKIE_NAME = "admin_session";
const SESSION_SECRET = "masjid-admin-secret-key-change-in-production";

// Simple session token (in production, use proper JWT or session management)
export function createSessionToken(): string {
  const timestamp = Date.now();
  const token = Buffer.from(`${timestamp}-${SESSION_SECRET}`).toString("base64");
  return token;
}

export function verifySessionToken(token: string): boolean {
  try {
    const decoded = Buffer.from(token, "base64").toString("utf-8");
    const [timestamp] = decoded.split("-");
    const sessionAge = Date.now() - parseInt(timestamp, 10);
    // Session expires after 24 hours
    return sessionAge < 24 * 60 * 60 * 1000;
  } catch {
    return false;
  }
}

export function login(email: string, password: string): boolean {
  if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
    return true;
  }
  return false;
}

export function createSession(): string {
  return createSessionToken();
}
