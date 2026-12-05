import { cn } from '@/lib/utils'

export type WaveVariant = 'gentle' | 'layered' | 'crest'

interface WaveDividerProps {
  variant?: WaveVariant
  flip?: boolean
  className?: string
}

/**
 * Decorative organic SVG wave divider for smooth transitions between sections.
 * Uses `currentColor` so callers control the wave fill via Tailwind `text-*` utilities.
 */
export function WaveDivider({ variant = 'layered', flip = false, className }: WaveDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none w-full overflow-hidden leading-none select-none',
        flip && 'rotate-180',
        className,
      )}
    >
      {variant === 'gentle' && (
        <svg
          viewBox="0 0 1440 96"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="block h-10 w-full md:h-16 lg:h-20"
        >
          <path
            d="M0 38C240 86 480 94 720 62C960 30 1200 -6 1440 34V96H0V38Z"
            className="fill-current opacity-35"
          />
          <path
            d="M0 54C280 14 540 12 820 48C1080 82 1280 78 1440 48V96H0V54Z"
            className="fill-current"
          />
        </svg>
      )}

      {variant === 'layered' && (
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="block h-12 w-full md:h-20 lg:h-24"
        >
          <path
            d="M0 44C210 92 430 104 690 66C950 28 1190 4 1440 46V120H0V44Z"
            className="fill-current opacity-25"
          />
          <path
            d="M0 68C260 22 520 20 790 58C1060 96 1260 88 1440 52V120H0V68Z"
            className="fill-current opacity-45"
          />
          <path
            d="M0 84C320 48 610 52 900 80C1140 104 1310 96 1440 72V120H0V84Z"
            className="fill-current"
          />
        </svg>
      )}

      {variant === 'crest' && (
        <svg
          viewBox="0 0 1440 110"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="block h-12 w-full md:h-18 lg:h-22"
        >
          <path
            d="M0 72C180 28 380 12 620 34C860 56 1120 96 1440 42V110H0V72Z"
            className="fill-current opacity-30"
          />
          <path
            d="M0 86C240 52 490 44 740 66C990 88 1220 92 1440 60V110H0V86Z"
            className="fill-current"
          />
        </svg>
      )}
    </div>
  )
}
