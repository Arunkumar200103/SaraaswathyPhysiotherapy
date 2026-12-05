'use client'

import { CalendarDays, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { ClinicLogo } from '@/components/clinic-logo'
import { primaryButton } from '@/components/ui-styles'
import { navigationLinks } from '@/lib/clinic'

const desktopLinkClass =
  'rounded-full px-3.5 py-1.5 text-[14px] font-medium text-foreground/80 transition-all duration-200 hover:bg-mint/70 hover:text-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring'

const mobileLinkClass =
  'flex items-center rounded-xl px-4 py-3.5 text-[16px] font-semibold text-foreground transition-colors active:bg-mint hover:bg-mint hover:text-deep'

export function SiteNavbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const updateScrolledState = () => setIsScrolled(window.scrollY > 8)
    updateScrolledState()
    window.addEventListener('scroll', updateScrolledState, { passive: true })
    return () => window.removeEventListener('scroll', updateScrolledState)
  }, [])

  useEffect(() => {
    if (!isMenuOpen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMenuOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isMenuOpen])

  function handleMobileLinkClick(href: string) {
    setIsMenuOpen(false)
    if (href.startsWith('#')) {
      const target = document.querySelector(href)
      if (target) {
        window.setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }, 50)
      }
    }
  }

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-card/95 shadow-[0_10px_30px_-14px_rgba(7,92,67,0.22)] backdrop-blur-md'
            : 'bg-card shadow-[0_1px_0_0_var(--border)]'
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
              className="relative z-10 inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-foreground transition-colors hover:bg-mint active:bg-mint focus-visible:outline-2 focus-visible:outline-ring lg:hidden"
            >
              {isMenuOpen ? <X aria-hidden="true" className="size-6" /> : <Menu aria-hidden="true" className="size-6" />}
            </button>
          </div>
        </div>
      </header>

      {isMenuOpen && (
        <div className="fixed inset-x-0 top-[76px] bottom-0 z-50 lg:hidden">
          <div
            aria-hidden="true"
            onClick={() => setIsMenuOpen(false)}
            className="absolute inset-0 bg-foreground/25 backdrop-blur-[2px]"
          />
          <div
            id="mobile-navigation"
            className="relative border-t border-border bg-card shadow-[0_20px_44px_-16px_rgba(7,92,67,0.3)]"
          >
            <nav aria-label="Mobile" className="mx-auto flex max-w-[1440px] flex-col gap-1 px-5 py-4">
              {navigationLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(event) => {
                    event.preventDefault()
                    handleMobileLinkClick(link.href)
                  }}
                  className={mobileLinkClass}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#appointment"
                onClick={(event) => {
                  event.preventDefault()
                  handleMobileLinkClick('#appointment')
                }}
                className={`${primaryButton} mt-3 w-full`}
              >
                <CalendarDays aria-hidden="true" className="size-4" />
                Book Appointment
              </a>
            </nav>
          </div>
        </div>
      )}
    </>
  )
}
