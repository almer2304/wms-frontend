import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const token = request.cookies.get('token')?.value;
  const userCookie = request.cookies.get('user')?.value;
  
  const isAuthPage = request.nextUrl.pathname.startsWith('/login');

  if (!token && !isAuthPage) {
    if (request.nextUrl.pathname.startsWith('/api')) return NextResponse.next();
    return NextResponse.redirect(new URL('/login', request.url));
  }

  if (token && isAuthPage) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  // Role based protection
  if (token && userCookie) {
    try {
      const user = JSON.parse(userCookie);
      const isAdminRoute = (request.nextUrl.pathname.startsWith('/pengaturan') && request.nextUrl.pathname !== '/pengaturan/profil') || 
                           request.nextUrl.pathname.startsWith('/laporan');
      
      if (isAdminRoute && user.peran !== 'admin') {
        return NextResponse.redirect(new URL('/', request.url));
      }
    } catch (e) {
      // invalid cookie parsing
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
