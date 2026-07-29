import { cn } from '@/lib/utils'

interface ProductImageProps {
  colors: string[]
  name: string
  className?: string
  beadCount?: number
}

/** Elegant abstract prayer-bead visual using product color palette */
export function ProductImage({ colors, name, className, beadCount = 33 }: ProductImageProps) {
  const primary = colors[0] || '#5C4033'
  const secondary = colors[1] || colors[0] || '#C4A574'
  const tertiary = colors[2] || secondary

  const beads = Math.min(beadCount === 99 ? 11 : 7, 11)

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-2xl bg-cream dark:bg-[#2A221C]',
        className
      )}
      role="img"
      aria-label={name}
    >
      {/* Atmosphere */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          background: `radial-gradient(ellipse at 30% 20%, ${secondary}55 0%, transparent 55%), radial-gradient(ellipse at 70% 80%, ${primary}33 0%, transparent 50%)`,
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Bead strand */}
      <svg
        viewBox="0 0 200 240"
        className="absolute inset-0 h-full w-full p-4"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <linearGradient id={`bead-g-${primary.replace('#', '')}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={secondary} />
            <stop offset="50%" stopColor={primary} />
            <stop offset="100%" stopColor={tertiary} />
          </linearGradient>
          <filter id="softShadow">
            <feDropShadow dx="0" dy="2" stdDeviation="2" floodOpacity="0.25" />
          </filter>
        </defs>

        {/* String */}
        <path
          d={`M100 28 ${Array.from({ length: beads }, (_, i) => {
            const y = 28 + (i + 1) * (160 / (beads + 1))
            const x = 100 + Math.sin(i * 0.9) * 8
            return `L${x} ${y}`
          }).join(' ')} L100 200`}
          stroke={tertiary}
          strokeWidth="1.5"
          fill="none"
          opacity="0.5"
        />

        {/* Beads */}
        {Array.from({ length: beads }, (_, i) => {
          const y = 40 + i * (150 / beads)
          const x = 100 + Math.sin(i * 0.9) * 8
          const r = 9 + (i % 3)
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={r}
              fill={`url(#bead-g-${primary.replace('#', '')})`}
              filter="url(#softShadow)"
              opacity={0.92}
            />
          )
        })}

        {/* Tassel */}
        <path
          d="M100 195 L100 220 M92 205 Q100 230 108 205 M88 208 Q100 235 112 208"
          stroke={secondary}
          strokeWidth="1.8"
          strokeLinecap="round"
          fill="none"
          opacity="0.85"
        />
      </svg>

      {/* Soft vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent pointer-events-none" />
    </div>
  )
}
