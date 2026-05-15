'use server'

import { redirect } from 'next/navigation'
import {
  createSession,
  setSessionCookie,
  deleteSessionCookie
} from '@/lib/auth'
import { User } from '@/lib/types'
import { findUserByEmail, addUser, updateUser, UserWithPassword, getUsers } from '@/lib/db/users'

interface ActionResult {
  success: boolean
  error?: string
  user?: User
}

export async function loginAction(formData: FormData): Promise<ActionResult> {
  const email = formData.get('email') as string
  const password = formData.get('password') as string

  if (!email || !password) {
    return { success: false, error: 'Email and password are required' }
  }

  const user = await findUserByEmail(email)

  if (!user || user.password !== password) {
    return { success: false, error: 'Invalid email or password. Try admin@woodmuse.com / admin123' }
  }

  const token = await createSession(user)
  await setSessionCookie(token)

  return {
    success: true,
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      createdAt: user.createdAt,
    }
  }
}

export async function signupAction(formData: FormData): Promise<ActionResult> {
  const name = formData.get('name') as string
  const email = formData.get('email') as string
  const password = formData.get('password') as string

  if (!name || !email || !password) {
    return { success: false, error: 'All fields are required' }
  }

  if (password.length < 6) {
    return { success: false, error: 'Password must be at least 6 characters' }
  }

  const existingUser = await findUserByEmail(email)

  if (existingUser) {
    return { success: false, error: 'An account with this email already exists' }
  }

  const newUser: UserWithPassword = {
    id: `customer-${Date.now()}`,
    email: email.toLowerCase(),
    name,
    role: 'customer' as const,
    password,
    createdAt: new Date().toISOString(),
  }

  await addUser(newUser)

  const token = await createSession(newUser)
  await setSessionCookie(token)

  return {
    success: true,
    user: {
      id: newUser.id,
      email: newUser.email,
      name: newUser.name,
      role: newUser.role,
      createdAt: newUser.createdAt,
    }
  }
}

export async function logoutAction() {
  await deleteSessionCookie()
  redirect('/')
}

export async function updateProfileAction(formData: FormData): Promise<ActionResult> {
  const userId = formData.get('userId') as string
  const name = formData.get('name') as string
  const email = formData.get('email') as string

  if (!userId || !name || !email) {
    return { success: false, error: 'All fields are required' }
  }

  const users = await getUsers()
  const existingUser = users.find((u) => u.id === userId)

  if (!existingUser) {
    return { success: false, error: 'User not found' }
  }

  const emailTaken = users.some(
    (u) => u.email.toLowerCase() === email.toLowerCase() && u.id !== userId
  )
  if (emailTaken) {
    return { success: false, error: 'Email is already in use' }
  }

  const updatedUser: UserWithPassword = {
    ...existingUser,
    name,
    email: email.toLowerCase(),
  }

  await updateUser(updatedUser)

  const token = await createSession(updatedUser)
  await setSessionCookie(token)

  return {
    success: true,
    user: {
      id: updatedUser.id,
      email: updatedUser.email,
      name: updatedUser.name,
      role: updatedUser.role,
      createdAt: updatedUser.createdAt,
    },
  }
}
