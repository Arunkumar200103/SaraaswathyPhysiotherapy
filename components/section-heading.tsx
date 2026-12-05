interface SectionHeadingProps {
  id: string
  title: string
}

export function SectionHeading({ id, title }: SectionHeadingProps) {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex items-center justify-center gap-4 sm:gap-5">
        <span
          aria-hidden="true"
          className="hidden h-0.5 w-14 rounded-full bg-linear-to-r from-transparent to-primary/50 sm:block"
        />
        <h2 id={id} className="text-center text-[26px] font-extrabold leading-tight tracking-tight text-foreground md:text-[32px]">
          {title}
        </h2>
        <span
          aria-hidden="true"
          className="hidden h-0.5 w-14 rounded-full bg-linear-to-l from-transparent to-primary/50 sm:block"
        />
      </div>
      <svg
        aria-hidden="true"
        viewBox="0 0 72 10"
        fill="none"
        className="h-2.5 w-18 text-primary/45"
      >
        <path
          d="M2 5C10 1 18 9 26 5C34 1 42 9 50 5C58 1 64 7 70 5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  )
}
