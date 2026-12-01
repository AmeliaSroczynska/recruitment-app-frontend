import { useEffect, useState, type ReactNode } from 'react'
import { AuthContext, type User } from '@/auth/AuthContext'
import { api } from '@/lib/api'

const initialUser = api<User | null>('auth/me/').catch(() => null)

function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    initialUser.then(setUser).finally(() => setIsLoading(false))
  }, [])

  async function logout() {
    await api('auth/logout/', { method: 'POST' })
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, setUser, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export { AuthProvider }
