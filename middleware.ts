// middleware.ts
// import { NextResponse } from 'next/server'
// import type { NextRequest } from 'next/server'

import { headers } from "next/headers"
import { NextRequest, NextResponse } from "next/server"

export async function middleware(request: NextRequest) {
  console.log('>>>> middleware <<<<')

  // check if request is for API routes
  if (request.nextUrl.pathname.startsWith('/api')) {
    // get Auth header

    // use request.headers in middleware if we already have access
    const authHeader = request.headers.get('Authorization')

    // use this in Server Components to fetch explictily
    // const authHeader = (await headers()).get('Authorization')

    if (!authHeader) {
        return NextResponse.json(
            { success: false, message: 'Auth header is required'},
            { status: 401 }
        )
    }

    // TODO; add auth logic here
    // validate JWT, check auth schemes, etc
  }

  // continue with request for non-api routes, or if Auth is valid
  return NextResponse.next()
}

export const config = {
    // all routes
    // matcher: ['/']
    matcher: ['/api/:path*']
//   matcher: ['/dashboard/:path*', '/api/:path*'],
}