"use client"

import { createContext, useContext, useState, useCallback, type ReactNode } from "react"

export type UserType = "registered" | "guest" | null

interface User {
  id: string
  name: string
  type: UserType
}

interface UserContextType {
  user: User | null
  login: (name: string) => void
  loginAsGuest: () => void
  logout: () => void
}

const UserContext = createContext<UserContextType | null>(null)

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)

  const login = useCallback((name: string) => {
    setUser({ id: `user_${Date.now()}`, name, type: "registered" })
  }, [])

  const loginAsGuest = useCallback(() => {
    setUser({ id: `guest_${Date.now()}`, name: "Guest", type: "guest" })
  }, [])

  const logout = useCallback(() => {
    setUser(null)
  }, [])

  return (
    <UserContext.Provider value={{ user, login, loginAsGuest, logout }}>
      {children}
    </UserContext.Provider>
  )
}

export function useUser() {
  const ctx = useContext(UserContext)
  if (!ctx) throw new Error("useUser must be inside UserProvider")
  return ctx
}
