// src/components/ui/Resizable.tsx
import * as React from 'react'
import { GripVertical } from 'lucide-react'
import {
  PanelGroup,
  Panel,
  PanelResizeHandle,
} from 'react-resizable-panels'
import { cn } from '@lib/utils'

export const ResizablePanelGroup: React.FC<
  React.ComponentProps<typeof PanelGroup>
> = ({ className, ...props }) => (
  <PanelGroup
    className={cn(
      'flex h-full w-full',
      'data-[panel-group-direction=vertical]:flex-col',
      className
    )}
    {...props}
  />
)

export const ResizablePanel = Panel

export interface ResizableHandleProps
  extends React.ComponentProps<typeof PanelResizeHandle> {
  withHandle?: boolean
}

export const ResizableHandle: React.FC<ResizableHandleProps> = ({
  withHandle,
  className,
  ...props
}) => (
  <PanelResizeHandle
    className={cn(
      'relative flex items-center justify-center bg-border',
      'data-[panel-group-direction=vertical]:h-px data-[panel-group-direction=vertical]:w-full',
      'focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring focus-visible:ring-offset-1',
      className
    )}
    {...props}
  >
    {withHandle && (
      <div className="z-10 flex h-4 w-3 items-center justify-center rounded-sm border bg-border">
        <GripVertical className="h-2.5 w-2.5" />
      </div>
    )}
  </PanelResizeHandle>
)
ResizableHandle.displayName = 'ResizableHandle'