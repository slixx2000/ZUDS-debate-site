import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { Session } from '@supabase/supabase-js'
import { supabase } from '../lib/supabase'

export interface Profile {
  id: string
  full_name: string
  student_id: string
  email: string
  phone: string | null
  year_of_study: string | null
  faculty: string | null
  role: 'member' | 'admin' | 'executive'
  status: 'pending' | 'active' | 'approved' | 'rejected'
}

interface AuthContextType {
  session: Session | null
  profile: Profile | null
  loading: boolean
  isAdmin: boolean
  isActive: boolean
}

const AuthContext = createContext<AuthContextType>({
  session: null,
  profile: null,
  loading: true,
  isAdmin: false,
  isActive: false,
})

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null)
  const [profile, setProfile] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(true)

  const fetchProfile = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single()
      
      if (error) {
        console.error('Error fetching profile:', error)
        setProfile(null)
      } else {
        setProfile(data as Profile)
      }
    } catch (err) {
      console.error('Unexpected error fetching profile:', err)
      setProfile(null)
    }
  }

  useEffect(() => {
    let mounted = true

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!mounted) return
      setSession(session)
      if (session?.user) {
        fetchProfile(session.user.id).finally(() => {
          if (mounted) setLoading(false)
        })
      } else {
        setLoading(false)
      }
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (!mounted) return
      setSession(session)
      
      if (session?.user) {
        setLoading(true)
        await fetchProfile(session.user.id)
        setLoading(false)
      } else {
        setProfile(null)
        setLoading(false)
      }
    })

    return () => {
      mounted = false
      subscription.unsubscribe()
    }
  }, [])

  const profileRole = profile?.role?.toLowerCase()
  const metadataRole = String(session?.user?.app_metadata?.role ?? session?.user?.user_metadata?.role ?? '').toLowerCase()
  const isAdmin = profileRole === 'admin' || profileRole === 'executive' || metadataRole === 'admin' || metadataRole === 'executive'

  const normalizedStatus = profile?.status?.toLowerCase()
  const isActive = normalizedStatus === 'active' || normalizedStatus === 'approved' || isAdmin

  return (
    <AuthContext.Provider value={{ session, profile, loading, isAdmin, isActive }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
