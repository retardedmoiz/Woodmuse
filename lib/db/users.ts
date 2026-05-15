import fs from 'fs'
import path from 'path'
import { User } from '@/lib/types'

const USERS_FILE = path.join(process.cwd(), 'lib/data/users.json')

export interface UserWithPassword extends User {
    password: string
}

export async function getUsers(): Promise<UserWithPassword[]> {
    try {
        if (!fs.existsSync(USERS_FILE)) {
            return []
        }
        const data = fs.readFileSync(USERS_FILE, 'utf8')
        return JSON.parse(data)
    } catch (error) {
        console.error('Error reading users file:', error)
        return []
    }
}

export async function saveUsers(users: UserWithPassword[]): Promise<void> {
    try {
        const dir = path.dirname(USERS_FILE)
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true })
        }
        fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2), 'utf8')
    } catch (error) {
        console.error('Error saving users file:', error)
    }
}

export async function findUserByEmail(email: string): Promise<UserWithPassword | undefined> {
    const users = await getUsers()
    return users.find(u => u.email.toLowerCase() === email.toLowerCase())
}

export async function addUser(user: UserWithPassword): Promise<void> {
    const users = await getUsers()
    users.push(user)
    await saveUsers(users)
}

export async function updateUser(updatedUser: UserWithPassword): Promise<void> {
    const users = await getUsers()
    const index = users.findIndex(u => u.id === updatedUser.id)
    if (index !== -1) {
        users[index] = updatedUser
        await saveUsers(users)
    }
}
