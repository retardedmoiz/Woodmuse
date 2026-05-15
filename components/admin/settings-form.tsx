'use client'

import { useState } from 'react'
import { Bell, CreditCard, Shield, Store } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Textarea } from '@/components/ui/textarea'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import { toast } from 'sonner'
import { updateSettingsAction } from '@/app/actions/settings'
import { StoreSettings } from '@/lib/db/settings'

interface SettingsFormProps {
    initialSettings: StoreSettings
}

export function SettingsForm({ initialSettings }: SettingsFormProps) {
    const [loading, setLoading] = useState(false)
    const [settings, setSettings] = useState<StoreSettings>(initialSettings)

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setLoading(true)

        try {
            const formData = new FormData()
            formData.append('storeName', settings.storeName)
            formData.append('storeEmail', settings.storeEmail)
            formData.append('storeDescription', settings.storeDescription)
            formData.append('currency', settings.currency)
            formData.append('timezone', settings.timezone)

            if (settings.notifications.newOrder) formData.append('newOrder', 'on')
            if (settings.notifications.lowStock) formData.append('lowStock', 'on')
            if (settings.notifications.customerMessages) formData.append('customerMessages', 'on')
            if (settings.notifications.weeklyReports) formData.append('weeklyReports', 'on')

            formData.append('freeShippingThreshold', settings.freeShippingThreshold.toString())
            formData.append('shippingCost', settings.shippingCost.toString())

            if (settings.security.twoFactor) formData.append('twoFactor', 'on')
            if (settings.security.sessionTimeout) formData.append('sessionTimeout', 'on')
            if (settings.security.loginNotifications) formData.append('loginNotifications', 'on')

            const result = await updateSettingsAction(formData)
            if (result.success) {
                toast.success('Settings updated successfully')
            } else {
                toast.error(result.error || 'Failed to update settings')
            }
        } catch (error) {
            toast.error('An error occurred while saving settings')
        } finally {
            setLoading(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} className="grid gap-8">
            {/* Store Information */}
            <div className="bg-card rounded-2xl border border-border p-6 lg:p-8">
                <div className="flex items-center gap-3 mb-6">
                    <div className="h-10 w-10 rounded-xl bg-secondary flex items-center justify-center">
                        <Store className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                        <h2 className="font-semibold text-foreground">Store Information</h2>
                        <p className="text-sm text-muted-foreground">Basic information about your store</p>
                    </div>
                </div>

                <div className="grid gap-6">
                    <div className="grid sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <Label htmlFor="storeName">Store Name</Label>
                            <Input
                                id="storeName"
                                value={settings.storeName}
                                onChange={(e) => setSettings({ ...settings, storeName: e.target.value })}
                                className="h-11"
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="storeEmail">Store Email</Label>
                            <Input
                                id="storeEmail"
                                type="email"
                                value={settings.storeEmail}
                                onChange={(e) => setSettings({ ...settings, storeEmail: e.target.value })}
                                className="h-11"
                                required
                            />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="storeDescription">Store Description</Label>
                        <Textarea
                            id="storeDescription"
                            value={settings.storeDescription}
                            onChange={(e) => setSettings({ ...settings, storeDescription: e.target.value })}
                            className="min-h-[100px]"
                            required
                        />
                    </div>
                    <div className="grid sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <Label htmlFor="currency">Currency</Label>
                            <Select
                                value={settings.currency}
                                onValueChange={(value) => setSettings({ ...settings, currency: value })}
                            >
                                <SelectTrigger className="h-11">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="usd">USD ($)</SelectItem>
                                    <SelectItem value="eur">EUR (€)</SelectItem>
                                    <SelectItem value="gbp">GBP (£)</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="timezone">Timezone</Label>
                            <Select
                                value={settings.timezone}
                                onValueChange={(value) => setSettings({ ...settings, timezone: value })}
                            >
                                <SelectTrigger className="h-11">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="pst">Pacific Time (PST)</SelectItem>
                                    <SelectItem value="est">Eastern Time (EST)</SelectItem>
                                    <SelectItem value="utc">UTC</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                </div>
            </div>

            {/* Notifications */}
            <div className="bg-card rounded-2xl border border-border p-6 lg:p-8">
                <div className="flex items-center gap-3 mb-6">
                    <div className="h-10 w-10 rounded-xl bg-secondary flex items-center justify-center">
                        <Bell className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                        <h2 className="font-semibold text-foreground">Notifications</h2>
                        <p className="text-sm text-muted-foreground">Configure email notifications</p>
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="flex items-center justify-between py-3 border-b border-border">
                        <div>
                            <div className="font-medium text-foreground">New order notifications</div>
                            <div className="text-sm text-muted-foreground">Receive email when a new order is placed</div>
                        </div>
                        <Switch
                            checked={settings.notifications.newOrder}
                            onCheckedChange={(checked) => setSettings({
                                ...settings,
                                notifications: { ...settings.notifications, newOrder: checked }
                            })}
                        />
                    </div>
                    <div className="flex items-center justify-between py-3 border-b border-border">
                        <div>
                            <div className="font-medium text-foreground">Low stock alerts</div>
                            <div className="text-sm text-muted-foreground">Receive alerts when products are running low</div>
                        </div>
                        <Switch
                            checked={settings.notifications.lowStock}
                            onCheckedChange={(checked) => setSettings({
                                ...settings,
                                notifications: { ...settings.notifications, lowStock: checked }
                            })}
                        />
                    </div>
                    <div className="flex items-center justify-between py-3 border-b border-border">
                        <div>
                            <div className="font-medium text-foreground">Customer messages</div>
                            <div className="text-sm text-muted-foreground">Receive notifications for customer inquiries</div>
                        </div>
                        <Switch
                            checked={settings.notifications.customerMessages}
                            onCheckedChange={(checked) => setSettings({
                                ...settings,
                                notifications: { ...settings.notifications, customerMessages: checked }
                            })}
                        />
                    </div>
                    <div className="flex items-center justify-between py-3 border-b border-border last:border-0">
                        <div>
                            <div className="font-medium text-foreground">Weekly reports</div>
                            <div className="text-sm text-muted-foreground">Receive weekly sales and analytics reports</div>
                        </div>
                        <Switch
                            checked={settings.notifications.weeklyReports}
                            onCheckedChange={(checked) => setSettings({
                                ...settings,
                                notifications: { ...settings.notifications, weeklyReports: checked }
                            })}
                        />
                    </div>
                </div>
            </div>

            {/* Payment Settings */}
            <div className="bg-card rounded-2xl border border-border p-6 lg:p-8">
                <div className="flex items-center gap-3 mb-6">
                    <div className="h-10 w-10 rounded-xl bg-secondary flex items-center justify-center">
                        <CreditCard className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                        <h2 className="font-semibold text-foreground">Payment Settings</h2>
                        <p className="text-sm text-muted-foreground">Manage payment providers</p>
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="flex items-center justify-between p-4 rounded-xl bg-muted/50 border border-border">
                        <div className="flex items-center gap-4">
                            <div className="h-12 w-12 rounded-lg bg-[#635BFF] flex items-center justify-center text-white font-bold">
                                S
                            </div>
                            <div>
                                <div className="font-medium text-foreground">Stripe</div>
                                <div className="text-sm text-green-600">Connected</div>
                            </div>
                        </div>
                        <Button type="button" variant="outline" size="sm">Configure</Button>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <Label htmlFor="freeShipping">Free Shipping Threshold ($)</Label>
                            <Input
                                id="freeShipping"
                                type="number"
                                value={settings.freeShippingThreshold}
                                onChange={(e) => setSettings({ ...settings, freeShippingThreshold: Number(e.target.value) })}
                                className="h-11"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="shippingCost">Default Shipping Cost ($)</Label>
                            <Input
                                id="shippingCost"
                                type="number"
                                value={settings.shippingCost}
                                onChange={(e) => setSettings({ ...settings, shippingCost: Number(e.target.value) })}
                                className="h-11"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Security */}
            <div className="bg-card rounded-2xl border border-border p-6 lg:p-8">
                <div className="flex items-center gap-3 mb-6">
                    <div className="h-10 w-10 rounded-xl bg-secondary flex items-center justify-center">
                        <Shield className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                        <h2 className="font-semibold text-foreground">Security</h2>
                        <p className="text-sm text-muted-foreground">Security and authentication settings</p>
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="flex items-center justify-between py-3 border-b border-border">
                        <div>
                            <div className="font-medium text-foreground">Two-factor authentication</div>
                            <div className="text-sm text-muted-foreground">Add an extra layer of security to your account</div>
                        </div>
                        <Switch
                            checked={settings.security.twoFactor}
                            onCheckedChange={(checked) => setSettings({
                                ...settings,
                                security: { ...settings.security, twoFactor: checked }
                            })}
                        />
                    </div>
                    <div className="flex items-center justify-between py-3 border-b border-border">
                        <div>
                            <div className="font-medium text-foreground">Session timeout</div>
                            <div className="text-sm text-muted-foreground">Automatically log out after 30 minutes of inactivity</div>
                        </div>
                        <Switch
                            checked={settings.security.sessionTimeout}
                            onCheckedChange={(checked) => setSettings({
                                ...settings,
                                security: { ...settings.security, sessionTimeout: checked }
                            })}
                        />
                    </div>
                    <div className="flex items-center justify-between py-3 border-b border-border last:border-0">
                        <div>
                            <div className="font-medium text-foreground">Login notifications</div>
                            <div className="text-sm text-muted-foreground">Receive email when someone logs into your account</div>
                        </div>
                        <Switch
                            checked={settings.security.loginNotifications}
                            onCheckedChange={(checked) => setSettings({
                                ...settings,
                                security: { ...settings.security, loginNotifications: checked }
                            })}
                        />
                    </div>

                    <div className="pt-4">
                        <Button type="button" variant="outline" className="text-destructive border-destructive hover:bg-destructive/10 bg-transparent">
                            Change Password
                        </Button>
                    </div>
                </div>
            </div>

            {/* Save Button */}
            <div className="flex justify-end">
                <Button type="submit" size="lg" className="px-8" disabled={loading}>
                    {loading ? 'Saving...' : 'Save Changes'}
                </Button>
            </div>
        </form>
    )
}
