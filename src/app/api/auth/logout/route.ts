import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const refreshToken = request.cookies.get('refresh_token')?.value

    if (refreshToken) {
      try {
        const backendUrl = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8080'
        await fetch(`${backendUrl}/api/v1/auth/logout`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ refresh_token: refreshToken }),
        })
      } catch {
        console.warn('[POST /api/auth/logout] Backend invalidation failed — continuing')
      }
    }

    const isProd = process.env.NODE_ENV === 'production'

    const response = NextResponse.json(
      { success: true, data: { message: 'Logged out successfully' } },
      { status: 200 }
    )

    const clearCookie = (name: string, httpOnly: boolean) => {
      response.cookies.set(name, '', {
        httpOnly,
        secure: isProd,
        sameSite: 'strict',
        maxAge: 0,
        path: '/',
      })
    }

    clearCookie('refresh_token', true)
    clearCookie('user_role', false)
    clearCookie('onboarding_complete', false)

    return response
  } catch (error) {
    console.error('[POST /api/auth/logout]', error)
    return NextResponse.json(
      {
        success: false,
        error: { code: 'SERVER_ERROR', message: 'Logout failed' },
      },
      { status: 500 }
    )
  }
}
