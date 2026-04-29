import React, { createContext, useContext, useState, useEffect } from 'react'

export type Role = 'habino_admin' | 'employee' | 'hr'

interface User {
  username: string
  role: Role
  displayName: string
  email: string
}

interface AuthContextType {
  user: User | null
  login: (username: string) => boolean
  logout: () => void
}

const roleMap: Record<string, Role> = {
  Habino: 'habino_admin',
  habino: 'habino_admin',
  employee: 'employee',
  HR: 'hr',
  hr: 'hr',
}

const userDetails: Record<string, Omit<User, 'role'>> = {
  Habino: { username: 'Habino', displayName: 'Admin Habino', email: 'admin@habino.co.th' },
  habino: { username: 'habino', displayName: 'Admin Habino', email: 'admin@habino.co.th' },
  employee: { username: 'employee', displayName: 'สมชาย รักบ้าน', email: 'somchai@abc.co.th' },
  HR: { username: 'HR', displayName: 'HR Manager', email: 'hr@abc.co.th' },
  hr: { username: 'hr', displayName: 'HR Manager', email: 'hr@abc.co.th' },
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem('habino_user')
    return stored ? JSON.parse(stored) : null
  })

  const login = (username: string): boolean => {
    const role = roleMap[username]
    if (!role) return false
    const details = userDetails[username]
    const newUser: User = { ...details, role }
    setUser(newUser)
    localStorage.setItem('habino_user', JSON.stringify(newUser))
    return true
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('habino_user')
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
