import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/ptisma'

type LoginBody = {
  email?: unknown
  password?: unknown
}

export async function POST(request: Request) {
  try {
    const body = await request.json() as LoginBody
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : ''
    const password = typeof body.password === 'string' ? body.password : ''

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 },
      )
    }

    const user = await prisma.user.findUnique({
      where: { email },
      select: { id: true, username: true, email: true, password: true },
    })

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return NextResponse.json(
        { error: 'Invalid email or password' },
        { status: 401 },
      )
    }

    const secret = process.env.JWT_SECRET
    if (!secret) {
      console.error('Login failed: JWT_SECRET is not configured')
      return NextResponse.json(
        { error: 'Server authentication is not configured' },
        { status: 500 },
      )
    }

    const token = jwt.sign(
      { id: user.id, email: user.email },
      secret,
      { expiresIn: '7d' },
    )

    const response = NextResponse.json(
      {
        message: 'Login successful',
        user: { id: user.id, username: user.username, email: user.email },
      },
      { status: 200 },
    )

    response.cookies.set('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7,
      path: '/',
    })

    return response
  } catch (error) {
    if (error instanceof SyntaxError) {
      return NextResponse.json(
        { error: 'Invalid JSON request body' },
        { status: 400 },
      )
    }

    console.error('Login failed:', error)
    return NextResponse.json(
      { error: 'Unable to login' },
      { status: 500 },
    )
  }
}
