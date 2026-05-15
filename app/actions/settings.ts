'use server'

import { revalidatePath } from 'next/cache'
import { getSettings, saveSettings, StoreSettings } from '@/lib/db/settings'

export async function updateSettingsAction(formData: FormData) {
    try {
        const settings: StoreSettings = {
            storeName: formData.get('storeName') as string,
            storeEmail: formData.get('storeEmail') as string,
            storeDescription: formData.get('storeDescription') as string,
            currency: formData.get('currency') as string,
            timezone: formData.get('timezone') as string,
            notifications: {
                newOrder: formData.get('newOrder') === 'on',
                lowStock: formData.get('lowStock') === 'on',
                customerMessages: formData.get('customerMessages') === 'on',
                weeklyReports: formData.get('weeklyReports') === 'on',
            },
            freeShippingThreshold: Number(formData.get('freeShippingThreshold')),
            shippingCost: Number(formData.get('shippingCost')),
            security: {
                twoFactor: formData.get('twoFactor') === 'on',
                sessionTimeout: formData.get('sessionTimeout') === 'on',
                loginNotifications: formData.get('loginNotifications') === 'on',
            }
        }

        await saveSettings(settings)
        revalidatePath('/admin/settings')
        return { success: true }
    } catch (error) {
        console.error('Failed to update settings:', error)
        return { success: false, error: 'Failed to update settings' }
    }
}

export async function fetchSettingsAction() {
    return await getSettings()
}
