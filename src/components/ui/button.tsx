import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50 disabled:pointer-events-none disabled:opacity-50 cursor-pointer',
  {
    variants: {
      variant: {
        default:
          'bg-brown-deep text-ivory hover:bg-brown shadow-soft dark:bg-gold dark:text-charcoal dark:hover:bg-gold-soft',
        secondary:
          'bg-cream text-brown-deep border border-sand hover:bg-sand dark:bg-[#2A221C] dark:text-beige-text dark:border-[#3A3028] dark:hover:bg-[#342A22]',
        outline:
          'border border-brown/20 bg-transparent text-brown-deep hover:bg-cream dark:border-gold/30 dark:text-beige-text dark:hover:bg-[#2A221C]',
        ghost:
          'hover:bg-cream text-brown-deep dark:hover:bg-[#2A221C] dark:text-beige-text',
        gold:
          'bg-gold/90 text-brown-deep hover:bg-gold shadow-soft',
        danger:
          'bg-red-50 text-red-700 hover:bg-red-100 dark:bg-red-950/40 dark:text-red-300',
      },
      size: {
        default: 'h-11 px-5 py-2',
        sm: 'h-9 rounded-lg px-3 text-xs',
        lg: 'h-12 rounded-xl px-8 text-base',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
    )
  }
)
Button.displayName = 'Button'

export { Button, buttonVariants }
