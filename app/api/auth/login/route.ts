import { NextResponse } from 'next/server';
import { createSession } from '@/lib/auth-service';

export async function POST(request: Request) {
  try {
    const { idToken } = await request.json();

    if (!idToken) {
      return NextResponse.json({ error: 'Missing ID token' }, { status: 400 });
    }

    const sessionCookie = await createSession(idToken);

    const response = NextResponse.json({ success: true }, { status: 200 });

    // Set the cookie
    response.cookies.set({
      name: 'session',
      value: sessionCookie,
      maxAge: 60 * 60 * 24 * 5, // 5 days
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      sameSite: 'lax',
    });

    return response;
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
