import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
  mfa_code: z.string().optional(),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const parsed = loginSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: {
            code: 'VALIDATION_ERROR',
            message: 'Invalid request data',
            details: parsed.error.flatten().fieldErrors,
          },
        },
        { status: 400 }
      )
    }

    const backendUrl = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8080'

    const response = await fetch(`${backendUrl}/api/v1/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Forwarded-For': request.headers.get('x-forwarded-for') ?? '',
        'User-Agent': request.headers.get('user-agent') ?? '',
      },
      body: JSON.stringify(parsed.data),
    })

    const data = await response.json()

    if (!response.ok) {
      return NextResponse.json(data, { status: response.status })
    }

    const nextResponse = NextResponse.json(
      {
        success: true,
        data: {
          access_token: data.data.access_token,
          user: data.data.user,
        },
      },
      { status: 200 }
    )

    const isProd = process.env.NODE_ENV === 'production'

    if (data.data?.refresh_token) {
      nextResponse.cookies.set('refresh_token', data.data.refresh_token, {
        httpOnly: true,
        secure: isProd,
        sameSite: 'strict',
        maxAge: 30 * 24 * 60 * 60,
        path: '/',
      })
    }

    if (data.data?.user?.role) {
      nextResponse.cookies.set('user_role', data.data.user.role, {
        httpOnly: false,
        secure: isProd,
        sameSite: 'strict',
        maxAge: 30 * 24 * 60 * 60,
        path: '/',
      })
    }

    nextResponse.cookies.set(
      'onboarding_complete',
      String(data.data?.user?.onboarding_completed ?? false),
      {
        httpOnly: false,
        secure: isProd,
        sameSite: 'strict',
        maxAge: 30 * 24 * 60 * 60,
        path: '/',
      }
    )

    return nextResponse
  } catch (error) {
    console.error('[POST /api/auth/login]', error)
    return NextResponse.json(
      {
        success: false,
        error: { code: 'SERVER_ERROR', message: 'An unexpected error occurred' },
      },
      { status: 500 }
    )
  }
}
