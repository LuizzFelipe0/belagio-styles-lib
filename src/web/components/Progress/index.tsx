import React from 'react'
import { progressStyles } from './styles'
import { semanticColors } from '../../tokens'

export interface ProgressProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'role' | 'aria-label'> {
  value?: number
  max?: number
  label: string
  fillColor?: string
  formatValue?: (value: number, max: number) => string
  size?: 'sm' | 'md' | 'lg'
  tone?: 'primary' | 'success' | 'warning' | 'error' | 'info'
  indeterminate?: boolean
  showValue?: boolean
  valuePlacement?: 'inside' | 'outside'
}

export function Progress({ value, max = 100, label, fillColor, formatValue, size = 'lg', tone = 'success', indeterminate = false, showValue = true, valuePlacement = 'inside', style, ...props }: ProgressProps) {
  const unknown = indeterminate || value === undefined || !Number.isFinite(value) || !Number.isFinite(max) || max <= 0
  const safeMax = Number.isFinite(max) && max > 0 ? max : 100
  const clampedValue = Number.isFinite(value) ? Math.min(Math.max(value!, 0), safeMax) : 0
  const percent = Math.round((clampedValue / safeMax) * 100)
  const accessibleValue = unknown ? undefined : formatValue?.(clampedValue, safeMax) ?? `${percent}%`
  const tones = { primary: semanticColors.primary, success: semanticColors.success, warning: semanticColors.warning, error: semanticColors.error, info: semanticColors.info }
  const foreground = { primary: semanticColors.onPrimary, success: semanticColors.onSuccess, warning: semanticColors.onWarning, error: semanticColors.onError, info: semanticColors.onInfo }[tone]
  const outside = valuePlacement === 'outside' || size === 'sm' || percent < 12 || fillColor != null
  const height = { sm: '0.8rem', md: '1.6rem', lg: '3rem' }[size]

  return (
    <div
      {...props}
      role="progressbar"
      aria-label={label}
      aria-valuemin={unknown ? undefined : 0}
      aria-valuemax={unknown ? undefined : safeMax}
      aria-valuenow={unknown ? undefined : clampedValue}
      aria-valuetext={unknown ? undefined : accessibleValue}
      style={progressStyles.root(style)}
    >
      <div style={{ ...progressStyles.track, height }}>
        <div className="belagio-progress__fill" style={{ ...progressStyles.fill(unknown ? 40 : percent, fillColor ?? (tone === 'success' ? undefined : tones[tone])), ...(unknown && { animation: 'belagio-progress-indeterminate 1.5s ease-in-out infinite' }) }}>
          {!unknown && showValue && !outside && percent > 0 && <span style={{ ...progressStyles.value, color: foreground }}>{accessibleValue}</span>}
        </div>
      </div>
      {!unknown && showValue && outside && <span aria-hidden="true" style={{ color: semanticColors.text }}>{accessibleValue}</span>}
    </div>
  )
}
