import { SignJWT, jwtVerify } from 'jose'
import { cookies } from 'next/headers'
import { User } from '@/lib/types'

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || 'woodmuse-secret-key-change-in-production'
)

const COOKIE_NAME = 'woodmuse_session'

export interface SessionPayload {
  userId: string
  email: string
  name: string
  role: 'customer' | 'admin'
  expiresAt: Date
}

// Demo users for the app (in production, use a real database)
export const DEMO_USERS: (User & { password: string })[] = [
  {
    id: 'admin-1',
    email: 'admin@woodmuse.com',
    name: 'Admin User',
    role: 'admin',
    password: 'admin123',
    createdAt: '2024-01-01T00:00:00Z',
  },
  {
    id: 'customer-1',
    email: 'customer@example.com',
    name: 'John Doe',
    role: 'customer',
    password: 'customer123',
    createdAt: '2024-01-15T00:00:00Z',
  },
]

export async function createSession(user: User): Promise<string> {
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 days

  const token = await new SignJWT({
    userId: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    expiresAt: expiresAt.toISOString(),
  })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime(expiresAt)
    .sign(JWT_SECRET)

  return token
}

export async function verifySession(token: string): Promise<SessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET)
    return payload as unknown as SessionPayload
  } catch {
    return null
  }
}

export async function getSession(): Promise<SessionPayload | null> {
  const cookieStore = await cookies()
  const token = cookieStore.get(COOKIE_NAME)?.value
  if (!token) return null
  return verifySession(token)
}

export async function setSessionCookie(token: string) {
  const cookieStore = await cookies()
  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: false, // Force false for localhost/demo to ensure cookies are set on HTTP
    sameSite: 'lax',
    path: '/',
    maxAge: 7 * 24 * 60 * 60, // 7 days
  })
}

export async function deleteSessionCookie() {
  const cookieStore = await cookies()
  cookieStore.delete(COOKIE_NAME)
}

export async function getCurrentUser(): Promise<User | null> {
  const session = await getSession()
  if (!session) return null

  return {
    id: session.userId,
    email: session.email,
    name: session.name,
    role: session.role,
    createdAt: new Date().toISOString(),
  }
}
