import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { LoginForm } from '@/components/auth/login-form'
import { getCurrentUser } from '@/lib/auth'

export const metadata: Metadata = {
  title: 'Sign In',
  description: 'Sign in to your WoodMuse account.',
}

export default async function LoginPage() {
  const user = await getCurrentUser()

  if (user) {
    redirect(user.role === 'admin' ? '/admin' : '/dashboard')
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 flex items-center justify-center pt-24 sm:pt-32 py-12 px-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="font-serif text-3xl font-semibold text-foreground">
              Welcome Back
            </h1>
            <p className="mt-2 text-muted-foreground">
              Sign in to your WoodMuse account
            </p>
          </div>

          <div className="bg-card border border-border rounded-2xl p-6 sm:p-8 shadow-sm">
            <LoginForm />

            <div className="mt-6 text-center text-sm">
              <span className="text-muted-foreground">Don&apos;t have an account? </span>
              <Link href="/signup" className="text-primary hover:underline font-medium">
                Create one
              </Link>
            </div>
          </div>

          <div className="mt-6 p-4 bg-secondary/50 rounded-xl">
            <p className="text-sm font-medium text-foreground mb-2">Demo Accounts:</p>
            <div className="text-xs text-muted-foreground space-y-1">
              <p><strong>Admin:</strong> admin@woodmuse.com / admin123</p>
              <p><strong>Customer:</strong> customer@example.com / customer123</p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
