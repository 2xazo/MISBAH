import { cn } from '@/lib/utils'

interface LogoProps {
  className?: string
  size?: 'sm' | 'md' | 'lg'
  showText?: boolean
}

export function Logo({ className, size = 'md', showText = true }: LogoProps) {
  const dims = { sm: 32, md: 40, lg: 56 }
  const s = dims[size]

  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      <svg
        width={s}
        height={s}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden
      >
        <rect width="64" height="64" rx="14" className="fill-brown-deep dark:fill-gold/20" />
        <circle cx="32" cy="18" r="5" className="fill-gold" />
        <circle cx="22" cy="27" r="4.2" className="fill-gold-soft opacity-90" />
        <circle cx="42" cy="27" r="4.2" className="fill-gold-soft opacity-90" />
        <circle cx="25" cy="37" r="3.8" className="fill-sand-dark dark:fill-gold/60" />
        <circle cx="39" cy="37" r="3.8" className="fill-sand-dark dark:fill-gold/60" />
        <path
          d="M32 40 L32 52 M27 48 Q32 56 37 48"
          className="stroke-gold"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
        <text
          x="32"
          y="22"
          textAnchor="middle"
          className="fill-ivory dark:fill-beige-text"
          fontSize="11"
          fontFamily="Noto Kufi Arabic, serif"
          fontWeight="700"
        >
          م
        </text>
      </svg>
      {showText && (
        <div className="flex flex-col leading-none">
          <span
            className={cn(
              'font-display font-bold text-brown-deep dark:text-beige-text',
              size === 'sm' && 'text-base',
              size === 'md' && 'text-xl',
              size === 'lg' && 'text-2xl'
            )}
          >
            مِسباح
          </span>
          <span className="text-[10px] tracking-widest text-brown/50 dark:text-beige-text/50 uppercase mt-0.5">
            Misbah
          </span>
        </div>
      )}
    </div>
  )
}
