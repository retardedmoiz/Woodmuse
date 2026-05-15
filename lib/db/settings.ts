import fs from 'fs'
import path from 'path'

const SETTINGS_FILE = path.join(process.cwd(), 'lib/data/settings.json')

export interface StoreSettings {
    storeName: string
    storeEmail: string
    storeDescription: string
    currency: string
    timezone: string
    notifications: {
        newOrder: boolean
        lowStock: boolean
        customerMessages: boolean
        weeklyReports: boolean
    }
    freeShippingThreshold: number
    shippingCost: number
    security: {
        twoFactor: boolean
        sessionTimeout: boolean
        loginNotifications: boolean
    }
}

export async function getSettings(): Promise<StoreSettings> {
    try {
        if (!fs.existsSync(SETTINGS_FILE)) {
            const defaultSettings: StoreSettings = {
                storeName: "WoodMuse",
                storeEmail: "hello@woodmuse.com",
                storeDescription: "Premium handcrafted wooden home décor and furniture.",
                currency: "usd",
                timezone: "pst",
                notifications: {
                    newOrder: true,
                    lowStock: true,
                    customerMessages: true,
                    weeklyReports: false
                },
                freeShippingThreshold: 150,
                shippingCost: 15,
                security: {
                    twoFactor: false,
                    sessionTimeout: true,
                    loginNotifications: true
                }
            }
            return defaultSettings
        }
        const data = fs.readFileSync(SETTINGS_FILE, 'utf8')
        return JSON.parse(data)
    } catch (error) {
        console.error('Error reading settings file:', error)
        throw error
    }
}

export async function saveSettings(settings: StoreSettings): Promise<void> {
    try {
        const dir = path.dirname(SETTINGS_FILE)
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true })
        }
        fs.writeFileSync(SETTINGS_FILE, JSON.stringify(settings, null, 2), 'utf8')
    } catch (error) {
        console.error('Error saving settings file:', error)
        throw error
    }
}
