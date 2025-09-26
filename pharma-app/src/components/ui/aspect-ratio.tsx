// src/components/ui/AspectRatio.tsx
import * as React from 'react'
import * as AspectRatioPrimitive from '@radix-ui/react-aspect-ratio'

export const AspectRatio = React.forwardRef<
  React.ElementRef<typeof AspectRatioPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof AspectRatioPrimitive.Root>
>(({ children, ...props }, ref) => (
  <AspectRatioPrimitive.Root ref={ref} {...props}>
    {children}
  </AspectRatioPrimitive.Root>
))
AspectRatio.displayName = 'AspectRatio'