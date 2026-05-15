import { redirect } from 'next/navigation'
import { logoutAction } from '@/app/actions/auth'

export default async function LogoutPage() {
  await logoutAction()
  redirect('/')
}
