import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export async function POST(request: Request) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('auth_token')?.value;
    
    if (token) {
      // Call Laravel Backend API to revoke token
      await fetch('http://127.0.0.1:8000/api/logout', {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}`
        },
      });
    }

    // Create NextResponse
    const res = NextResponse.json({ message: 'Logout sukses' });

    // Clear cookies
    res.cookies.delete('auth_token');
    res.cookies.delete('user_role');

    return res;

  } catch (error) {
    return NextResponse.json({ message: 'Terjadi kesalahan pada server' }, { status: 500 });
  }
}
