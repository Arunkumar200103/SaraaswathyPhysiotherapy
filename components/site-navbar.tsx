'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { CalendarDays, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { ClinicLogo } from '@/components/clinic-logo'
import { primaryButton } from '@/components/ui-styles'
import { navigationLinks } from '@/lib/clinic'

const desktopLinkClass =
  'rounded-full px-3.5 py-1.5 text-[14px] font-medium text-foreground/80 transition-all duration-200 hover:bg-mint/70 hover:text-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring'

const mobileLinkClass =
  'rounded-lg px-3 py-3 text-[15px] font-medium text-foreground transition-colors hover:bg-mint hover:text-deep'

export function SiteNavbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const updateScrolledState = () => setIsScrolled(window.scrollY > 8)
    updateScrolledState()
    window.addEventListener('scroll', updateScrolledState, { passive: true })
    return () => window.removeEventListener('scroll', updateScrolledState)
  }, [])

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-card/88 shadow-[0_10px_30px_-14px_rgba(7,92,67,0.22)] backdrop-blur-md'
          : 'bg-card/95 shadow-[0_1px_0_0_var(--border)] backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-[76px] w-full max-w-[1440px] items-center justify-between gap-3 px-5 md:gap-6 md:px-10">
        <ClinicLogo />

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {navigationLinks.map((link) => (
            <a key={link.href} href={link.href} className={desktopLinkClass}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden md:block">
            <a href="#appointment" className={`${primaryButton} h-11 px-5`}>
              <CalendarDays aria-hidden="true" className="size-4" />
              Book Appointment
            </a>
          </div>
          <button
            type="button"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMenuOpen((open) => !open)}
            className="inline-flex size-11 items-center justify-center rounded-full text-foreground transition-colors hover:bg-mint focus-visible:outline-2 focus-visible:outline-ring lg:hidden"
          >
            {isMenuOpen ? <X aria-hidden="true" className="size-6" /> : <Menu aria-hidden="true" className="size-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {isMenuOpen && (
          <motion.div
            id="mobile-navigation"
            key="mobile-navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="overflow-hidden border-t border-border bg-card lg:hidden"
          >
            <nav aria-label="Mobile" className="mx-auto flex max-w-[1440px] flex-col gap-1 px-5 py-4">
              {navigationLinks.map((link) => (
                <a key={link.href} href={link.href} onClick={closeMenu} className={mobileLinkClass}>
                  {link.label}
                </a>
              ))}
              <a href="#appointment" onClick={closeMenu} className={`${primaryButton} mt-3 w-full`}>
                <CalendarDays aria-hidden="true" className="size-4" />
                Book Appointment
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
