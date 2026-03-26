import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useAuth } from '../context/AuthProvider'
import { supabase } from '../lib/supabase'

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { session, isAdmin, isActive } = useAuth()

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Activities', href: '#what-we-do' },
    { name: 'Values', href: '#why-join' },
  ]

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    setMobileMenuOpen(false)
  }

  const portalHref = '/admin'
  const portalLabel = isAdmin ? 'Admin Portal' : 'Member Portal'

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-500 ease-in-out ${
          isScrolled
            ? 'py-4 bg-[#fdfdfc]/90 backdrop-blur-md border-b border-[#111]/5'
            : 'py-8 bg-transparent'
        }`}
      >
        <div className="container mx-auto px-8 md:px-12 flex items-center justify-between">
          <a href="#" className="flex-1 text-left">
            <span className="font-heading font-semibold text-2xl tracking-wide uppercase text-[#111]">
              Z.U.D.S.
            </span>
          </a>

          <div className="hidden md:flex flex-1 justify-center items-center">
            <ul className="flex items-center gap-12">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-xs uppercase tracking-[0.15em] font-medium text-[#111]/60 hover:text-[#111] transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-[1px] after:bg-[#111] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 after:origin-center"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden md:flex flex-1 justify-end items-center gap-6">
            {session && isActive && (
              <a
                href={portalHref}
                className="text-xs uppercase tracking-[0.1em] text-[#111]/50 hover:text-[#111] transition-colors"
              >
                {portalLabel}
              </a>
            )}
            {session ? (
              <button
                onClick={handleSignOut}
                className="text-xs uppercase tracking-[0.1em] text-[#111]/50 hover:text-red-600 transition-colors"
              >
                Sign Out
              </button>
            ) : (
              <a
                href="/admin"
                className="text-xs uppercase tracking-[0.1em] text-[#111]/50 hover:text-[#111] transition-colors"
              >
                Sign In
              </a>
            )}
            <a
              href="#join"
              className="px-6 py-3 border border-[#111] text-[#111] text-xs uppercase tracking-[0.1em] font-medium hover:bg-[#111] hover:text-white transition-all duration-300"
            >
              Join Now
            </a>
          </div>

          <div className="flex md:hidden flex-1 justify-end items-center">
            <button onClick={() => setMobileMenuOpen(true)} className="text-[#111] p-2">
              <Menu className="w-6 h-6 stroke-[1.5]" />
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 bg-[#fdfcfb] flex flex-col pt-24 pb-12 px-8"
          >
            <div className="absolute top-8 right-8">
              <button onClick={() => setMobileMenuOpen(false)} className="text-[#111] p-2">
                <X className="w-8 h-8 stroke-[1]" />
              </button>
            </div>
            <span className="font-heading font-semibold text-2xl tracking-wide uppercase text-[#111] absolute top-8 left-8">
              Z.U.D.S.
            </span>

            <div className="flex-1 flex flex-col justify-center gap-12">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-4xl md:text-6xl font-heading font-medium text-[#111] hover:text-[#111]/50 transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>

            <div className="flex flex-col gap-6 mt-auto pt-12 border-t border-[#111]/10">
              {session && isActive && (
                <a
                  href={portalHref}
                  className="text-sm uppercase tracking-widest text-[#111]/60 hover:text-[#111]"
                >
                  {portalLabel}
                </a>
              )}
              {session ? (
                <button onClick={handleSignOut} className="text-sm uppercase tracking-widest text-red-500 text-left">
                  Sign Out
                </button>
              ) : (
                <a href="/admin" className="text-sm uppercase tracking-widest text-[#111]/60 hover:text-[#111]">
                  Sign In
                </a>
              )}
              <a
                href="#join"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm uppercase tracking-widest text-[#111] flex items-center gap-2 group"
              >
                Join the Society <span className="group-hover:translate-x-2 transition-transform">&rarr;</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
