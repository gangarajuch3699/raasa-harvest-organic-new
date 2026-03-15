import { adminAuth } from './firebase-admin';

const SESSION_EXPIRY_MS = 60 * 60 * 24 * 5 * 1000; // 5 days

/**
 * Creates a Firebase session cookie from a client-side ID token.
 * Call this server-side (API route) after the client signs in.
 */
export async function createSession(idToken: string): Promise<string> {
  return adminAuth.createSessionCookie(idToken, {
    expiresIn: SESSION_EXPIRY_MS,
  });
}

/**
 * Verifies a session cookie and returns the decoded claims.
 * Throws if invalid or expired.
 */
export async function verifySession(sessionCookie: string) {
  return adminAuth.verifySessionCookie(sessionCookie, true /* checkRevoked */);
}
