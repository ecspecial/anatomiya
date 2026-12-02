import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'

export type SessionUser = {
  email: string
  company: string
  role: 'client' | 'staff'
}

type AuthValue = {
  user: SessionUser | null
  login: (email: string, role?: SessionUser['role']) => void
  logout: () => void
}

const AuthContext = createContext<AuthValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<SessionUser | null>(null)
  const value = useMemo<AuthValue>(() => ({
    user,
    login: (email, role = 'client') => setUser({
      email,
      company: role === 'staff' ? 'Сотрудник склада' : 'ООО «Сервис-Север»',
      role,
    }),
    logout: () => setUser(null),
  }), [user])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const value = useContext(AuthContext)
  if (!value) throw new Error('AuthProvider is missing')
  return value
}
