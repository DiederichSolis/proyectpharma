import * as React from "react"
import { useTheme } from "next-themes"
import { Toaster as SonnerToaster } from "sonner"

// Re-exportamos el tipo de props de Sonner para comodidad
export type ToasterProps = React.ComponentProps<typeof SonnerToaster>

export const Toaster: React.FC<ToasterProps> = (props) => {
  const { theme = "system" } = useTheme()

  return (
    <SonnerToaster
      theme={theme as ToasterProps["theme"]}
      className="toaster group"
      toastOptions={{
        classNames: {
          toast: "group toaster:bg-background toaster:text-foreground toaster:border-border toaster:shadow-lg",
          title: "font-semibold",
          description: "text-sm text-muted-foreground",
          actionButton: "bg-primary text-primary-foreground hover:bg-primary/90",
          cancelButton: "bg-muted text-muted-foreground hover:bg-muted/90",
        },
      }}
      {...props}
    />
  )
}

Toaster.displayName = "Toaster"