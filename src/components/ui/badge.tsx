import * as React from 'react'
import { cn } from '@/lib/utils'

function Badge({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'inline-flex items-center rounded-full border border-sand bg-cream px-2.5 py-0.5 text-xs font-medium text-brown dark:bg-[#2A221C] dark:border-[#3A3028] dark:text-beige-text',
        className
      )}
      {...props}
    />
  )
}

export { Badge }
