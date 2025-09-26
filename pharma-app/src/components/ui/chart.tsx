// src/components/ui/Chart.tsx
import * as React from 'react'
import * as Recharts from 'recharts'
import { cn } from '@lib/utils'

// Define tus temas CSS (light = sin selector, dark = ".dark")
const THEMES = { light: '', dark: '.dark' } as const

export type ChartConfig = {
  [series: string]: {
    label?: React.ReactNode
    icon?: React.ComponentType
  } & (
    | { color?: string; theme?: never }
    | { color?: never; theme: Record<keyof typeof THEMES, string> }
  )
}

type ChartContextProps = { config: ChartConfig }
const ChartContext = React.createContext<ChartContextProps | null>(null)
export function useChart() {
  const ctx = React.useContext(ChartContext)
  if (!ctx) throw new Error('useChart must be used within a <ChartContainer />')
  return ctx
}

export const ChartContainer = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<'div'> & {
    config: ChartConfig
    children: React.ComponentProps<typeof Recharts.ResponsiveContainer>['children']
    id?: string
  }
>(({ id, className, config, children, ...props }, ref) => {
  const unique = React.useId().replace(/:/g, '')
  const chartId = `chart-${id ?? unique}`

  return (
    <ChartContext.Provider value={{ config }}>
      <div
        data-chart={chartId}
        ref={ref}
        className={cn(
          'flex aspect-video justify-center text-xs',
          '[&_line]:stroke-[--color-border]',
          '[&_dot]:stroke-transparent',
          '[&_surface]:outline-none',
          className
        )}
        {...props}
      >
        <ChartStyle id={chartId} config={config} />
        <Recharts.ResponsiveContainer>
          {children}
        </Recharts.ResponsiveContainer>
      </div>
    </ChartContext.Provider>
  )
})
ChartContainer.displayName = 'ChartContainer'

const ChartStyle = ({
  id,
  config,
}: {
  id: string
  config: ChartConfig
}) => {
  const entries = Object.entries(config).filter(
    ([, c]) => c.theme || c.color
  )
  if (!entries.length) return null

  const css = Object.entries(THEMES)
    .map(([theme, sel]) => {
      const lines = entries
        .map(([key, c]) => {
          const col = c.theme?.[theme as keyof typeof c.theme] ?? c.color
          return col ? `  --color-${key}: ${col};` : null
        })
        .filter(Boolean)
        .join('\n')
      return `${sel}[data-chart=${id}] {\n${lines}\n}`
    })
    .join('\n')

  return <style dangerouslySetInnerHTML={{ __html: css }} />
}

export const ChartTooltip = Recharts.Tooltip

export const ChartTooltipContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<typeof Recharts.Tooltip> & {
    hideLabel?: boolean
    hideIndicator?: boolean
    indicator?: 'line' | 'dot' | 'dashed'
    nameKey?: string
    labelKey?: string
  }
>((props, ref) => {
  const { active, payload, hideLabel = false, hideIndicator = false, indicator = 'dot', label, labelFormatter, labelClassName, formatter, color, nameKey, labelKey, className } = props
  const { config } = useChart()
  if (!active || !payload?.length) return null

  // ...tu lógica de renderizado de tooltip (idéntica a la demo)
  return (
    <div
      ref={ref}
      className={cn(
        'grid min-w-[8rem] gap-1.5 rounded-lg border border-border/50 bg-background px-2.5 py-1.5 text-xs shadow-xl',
        className
      )}
    >
      {/* Aquí metes tu contenido mapeando payload */}
    </div>
  )
})
ChartTooltipContent.displayName = 'ChartTooltipContent'

export const ChartLegend = Recharts.Legend

export const ChartLegendContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<'div'> & Pick<Recharts.LegendProps, 'payload' | 'verticalAlign'> & {
    hideIcon?: boolean
    nameKey?: string
  }
>(({ payload, verticalAlign = 'bottom', hideIcon = false, className }, ref) => {
  const { config } = useChart()
  if (!payload?.length) return null

  return (
    <div
      ref={ref}
      className={cn(
        'flex items-center justify-center gap-4',
        verticalAlign === 'top' ? 'pb-3' : 'pt-3',
        className
      )}
    >
      {payload.map(item => {
        const key = (item.dataKey || 'value') as keyof ChartConfig
        const cfg = config[key]
        return (
          <div key={String(item.value)} className="flex items-center gap-1.5">
            {!hideIcon && (cfg?.icon ? <cfg.icon /> : <div className="h-2 w-2 rounded-[2px]" style={{ backgroundColor: item.color }} />)}
            {cfg?.label ?? item.value}
          </div>
        )
      })}
    </div>
  )
})
ChartLegendContent.displayName = 'ChartLegendContent'