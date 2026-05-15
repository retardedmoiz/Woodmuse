import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { ChevronRight } from 'lucide-react'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { ProfileForm } from '@/components/dashboard/profile-form'
import { getCurrentUser } from '@/lib/auth'

export const metadata: Metadata = {
  title: 'My Profile',
  description: 'Manage your profile information.',
}

export default async function ProfilePage() {
  const user = await getCurrentUser()
  
  if (!user) {
    redirect('/login')
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 py-8 sm:py-12">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
            <Link href="/dashboard" className="hover:text-primary transition-colors">
              Dashboard
            </Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground">Profile</span>
          </nav>

          <h1 className="font-serif text-3xl font-semibold text-foreground mb-8">
            My Profile
          </h1>

          <div className="bg-card border border-border rounded-2xl p-6 sm:p-8">
            <ProfileForm user={user} />
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  )
}
