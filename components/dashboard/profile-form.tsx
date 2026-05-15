'use client'

import React from "react"

import { useState, useTransition } from 'react'
import { Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { useStore } from '@/lib/store'
import { updateProfileAction } from '@/app/actions/auth'
import { User } from '@/lib/types'
import { toast } from 'sonner'

interface ProfileFormProps {
  user: User
}

export function ProfileForm({ user }: ProfileFormProps) {
  const { setUser } = useStore()
  const [isPending, startTransition] = useTransition()
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError('')
    
    const formData = new FormData(e.currentTarget)
    formData.append('userId', user.id)
    
    startTransition(async () => {
      const result = await updateProfileAction(formData)
      
      if (result.success && result.user) {
        setUser(result.user)
        toast.success('Profile updated successfully!')
      } else {
        setError(result.error || 'Failed to update profile')
      }
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="p-3 rounded-lg bg-destructive/10 text-destructive text-sm">
          {error}
        </div>
      )}

      <div className="space-y-4">
        <h2 className="font-medium text-foreground">Personal Information</h2>
        
        <div className="space-y-2">
          <Label htmlFor="name">Full Name</Label>
          <Input
            id="name"
            name="name"
            type="text"
            defaultValue={user.name}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Email Address</Label>
          <Input
            id="email"
            name="email"
            type="email"
            defaultValue={user.email}
            required
          />
        </div>
      </div>

      <Separator />

      <div className="space-y-4">
        <h2 className="font-medium text-foreground">Account Details</h2>
        
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Account Type</span>
          <span className="capitalize font-medium text-foreground">{user.role}</span>
        </div>
        
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Member Since</span>
          <span className="font-medium text-foreground">
            {new Date(user.createdAt).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </span>
        </div>
      </div>

      <div className="pt-4">
        <Button type="submit" disabled={isPending}>
          {isPending && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
          Save Changes
        </Button>
      </div>
    </form>
  )
}
