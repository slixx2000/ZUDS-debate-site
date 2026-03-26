import { useState } from 'react'
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../context/AuthProvider'
import {
  LayoutDashboard,
  Users,
  FileText,
  DollarSign,
  Archive,
  CheckSquare,
  LogOut,
  Menu,
  X
} from 'lucide-react'

export default function AdminLayout() {
  const [isSidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const { session, profile, loading, isAdmin, isActive } = useAuth()

  // Auth state for login form
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loginLoading, setLoginLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  const allNavItems = [
    { name: 'Dashboard', path: '/admin', icon: <LayoutDashboard className="w-5 h-5" />, adminOnly: false },
    { name: 'Membership', path: '/admin/membership', icon: <Users className="w-5 h-5" />, adminOnly: true },
    { name: 'CMS', path: '/admin/cms', icon: <FileText className="w-5 h-5" />, adminOnly: true },
    { name: 'Finances', path: '/admin/finances', icon: <DollarSign className="w-5 h-5" />, adminOnly: false },
    { name: 'Archive', path: '/admin/archive', icon: <Archive className="w-5 h-5" />, adminOnly: false },
    { name: 'Tasks', path: '/admin/tasks', icon: <CheckSquare className="w-5 h-5" />, adminOnly: false },
  ]
  const navItems = allNavItems.filter(item => !item.adminOnly || isAdmin)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoginLoading(true)
    setErrorMsg('')
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) setErrorMsg(error.message)
    setLoginLoading(false)
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    navigate('/')
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 text-[#111]/30 font-sans tracking-widest text-[10px] uppercase">
        Authenticating...
      </div>
    )
  }

  // Not logged in — show login form
  if (!session) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#fdfcfb] p-6">
        <div className="w-full max-w-md bg-white p-10 shadow-sm border border-[#111]/5">
          <div className="mb-10">
            <span className="block text-[10px] uppercase tracking-[0.2em] text-[#111]/40 mb-3">ZUDS Internal</span>
            <h2 className="text-3xl font-heading font-medium text-[#111]">Sign In</h2>
          </div>

          {errorMsg && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-600 text-sm">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-8">
            <div className="relative group">
              <input type="email" id="loginEmail" value={email} onChange={e => setEmail(e.target.value)} required className="w-full border-b border-[#111]/20 py-3 text-[#111] focus:border-[#111] outline-none peer bg-transparent text-sm transition-colors" />
              <label htmlFor="loginEmail" className="absolute left-0 top-3 text-[#111]/40 text-sm cursor-text transition-all peer-focus:-top-4 peer-focus:text-[10px] peer-focus:uppercase peer-focus:tracking-widest peer-valid:-top-4 peer-valid:text-[10px] peer-valid:uppercase peer-valid:tracking-widest">Email Address</label>
            </div>
            <div className="relative group">
              <input type="password" id="loginPassword" value={password} onChange={e => setPassword(e.target.value)} required className="w-full border-b border-[#111]/20 py-3 text-[#111] focus:border-[#111] outline-none peer bg-transparent text-sm transition-colors" />
              <label htmlFor="loginPassword" className="absolute left-0 top-3 text-[#111]/40 text-sm cursor-text transition-all peer-focus:-top-4 peer-focus:text-[10px] peer-focus:uppercase peer-focus:tracking-widest peer-valid:-top-4 peer-valid:text-[10px] peer-valid:uppercase peer-valid:tracking-widest">Password</label>
            </div>
            <button type="submit" disabled={loginLoading} className="w-full py-4 bg-[#111] text-white text-[10px] tracking-widest uppercase hover:opacity-80 transition-opacity disabled:opacity-40">
              {loginLoading ? 'Verifying...' : 'Sign In'}
            </button>
          </form>
          <div className="mt-8 text-center pt-6 border-t border-[#111]/10">
            <Link to="/" className="text-xs uppercase tracking-widest text-[#111]/40 hover:text-[#111] transition-colors">
              &larr; Return to Website
            </Link>
          </div>
        </div>
      </div>
    )
  }

  // Logged in but profile is pending or rejected
  if (!isActive) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#fdfcfb] p-6 text-center">
        <span className="block text-[10px] uppercase tracking-[0.2em] text-[#111]/40 mb-4">Application Status</span>
        <h2 className="text-3xl md:text-4xl font-heading font-medium text-[#111] mb-4">
          {profile?.status === 'rejected' ? 'Application Rejected' : 'Awaiting Approval'}
        </h2>
        <p className="text-[#111]/60 max-w-sm text-sm leading-relaxed mb-8">
          {profile?.status === 'rejected'
            ? 'Your membership application was not approved. Contact us for more information.'
            : 'Your application has been received and is under review by the administration committee. You will be notified once it is approved.'}
        </p>
        <button onClick={handleLogout} className="text-xs uppercase tracking-widest text-[#111]/40 hover:text-red-600 transition-colors">
          Sign Out
        </button>
      </div>
    )
  }

  // Fully authenticated and active
  return (
    <div className="min-h-screen bg-slate-50 flex text-[#111] font-sans">
      {isSidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white border-r border-[#111]/5 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 transition-transform duration-300 flex flex-col`}>
        <div className="p-6 flex items-center justify-between border-b border-[#111]/5">
          <Link to="/" className="font-heading font-medium text-xl">
            ZUDS <span className="italic font-light">Portal</span>
          </Link>
          <button className="lg:hidden" onClick={() => setSidebarOpen(false)}>
            <X className="w-5 h-5 text-[#111]/40" />
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path
            return (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-sm font-medium ${
                  isActive
                    ? 'bg-[#111] text-white'
                    : 'text-[#111]/50 hover:bg-[#111]/5 hover:text-[#111]'
                }`}
              >
                {item.icon}
                {item.name}
              </Link>
            )
          })}
        </nav>

        <div className="p-4 border-t border-[#111]/5">
          <div className="px-4 py-2 mb-2">
            <span className="block text-[10px] uppercase tracking-widest text-[#111]/30 truncate">{session.user.email}</span>
            <span className="block text-[10px] uppercase tracking-widest text-[#111]/30 capitalize">{profile?.role}</span>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 w-full rounded-lg text-[#111]/40 hover:bg-red-50 hover:text-red-600 transition-colors text-sm font-medium"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>

      <main className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <header className="h-16 bg-white border-b border-[#111]/5 flex items-center px-4 lg:hidden sticky top-0 z-30">
          <button onClick={() => setSidebarOpen(true)} className="p-2 text-[#111]/40 hover:text-[#111]">
            <Menu className="w-6 h-6" />
          </button>
          <span className="ml-4 font-heading font-medium">ZUDS Portal</span>
        </header>
        <div className="flex-1 overflow-auto p-6 lg:p-10 bg-slate-50">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
