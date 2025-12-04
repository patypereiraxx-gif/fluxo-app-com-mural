import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Permitir acesso à página inicial e API
  const { pathname } = request.nextUrl;
  
  if (
    pathname === '/' ||
    pathname.startsWith('/api/') ||
    pathname.startsWith('/_next/') ||
    pathname.startsWith('/favicon.ico') ||
    pathname.startsWith('/icon.svg')
  ) {
    return NextResponse.next();
  }

  // Para rotas protegidas (dashboard), a verificação será feita no cliente
  // pois precisamos acessar localStorage
  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|icon.svg).*)'],
};
