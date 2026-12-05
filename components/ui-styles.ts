export const buttonBase =
  'inline-flex h-12 items-center justify-center gap-2 rounded-[28px] px-6 text-[14px] font-semibold transition-all duration-200 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring'

export const primaryButton = `${buttonBase} bg-primary text-primary-foreground shadow-[0_8px_20px_-8px_rgba(23,107,85,0.55)] hover:-translate-y-0.5 hover:bg-deep hover:shadow-[0_12px_24px_-8px_rgba(7,92,67,0.55)]`

export const outlineButton = `${buttonBase} border border-primary/80 bg-transparent text-primary hover:-translate-y-0.5 hover:bg-mint`

export const sectionContainer = 'mx-auto w-full max-w-[1440px] px-5 md:px-10'
