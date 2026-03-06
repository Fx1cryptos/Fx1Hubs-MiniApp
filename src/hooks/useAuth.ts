import { useState, useEffect } from 'react'
import { blink } from '../blink/client'
import type { BlinkUser } from '@blinkdotnew/sdk'

export function useAuth() {
  const [user, setUser] = useState<BlinkUser | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = blink.auth.onAuthStateChanged((state) => {
      setUser(state.user)
      setLoading(state.isLoading)
    })
    return unsubscribe
  }, [])

  return {
    user,
    loading,
    isAuthenticated: !!user,
    login: () => blink.auth.login(window.location.href),
    logout: () => blink.auth.signOut(),
  }
}
