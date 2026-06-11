import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

export default function Container({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('mx-auto w-full max-w-7xl container-px', className)} {...props} />
  )
}
