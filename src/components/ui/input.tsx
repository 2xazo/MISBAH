import * as React from 'react'
import { cn } from '@/lib/utils'

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<'input'>>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          'flex h-11 w-full rounded-xl border border-sand bg-white px-4 py-2 text-sm text-charcoal placeholder:text-brown/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/40 focus-visible:border-gold/50 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-[#241E19] dark:border-[#3A3028] dark:text-beige-text dark:placeholder:text-beige-text/40',
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Input.displayName = 'Input'

export { Input }
