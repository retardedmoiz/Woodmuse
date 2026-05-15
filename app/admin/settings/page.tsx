import { getSettings } from '@/lib/db/settings'
import { SettingsForm } from '@/components/admin/settings-form'

export default async function AdminSettingsPage() {
  const initialSettings = await getSettings()

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="font-serif text-3xl font-semibold text-foreground">Settings</h1>
        <p className="text-muted-foreground mt-1">Manage your store settings and preferences</p>
      </div>

      <SettingsForm initialSettings={initialSettings} />
    </div>
  )
}
