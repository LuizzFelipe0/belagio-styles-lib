import React from 'react'
import { semanticColors } from '../../tokens'

export type BadgeTone = 'neutral' | 'primary' | 'success' | 'warning' | 'error' | 'info'
export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone
  size?: 'sm' | 'md'
  variant?: 'subtle' | 'solid'
  icon?: React.ReactNode
}

const toneColors = {
  neutral: { subtle: [semanticColors.neutralSurface, semanticColors.neutralText], solid: [semanticColors.neutralText, semanticColors.surface] },
  primary: { subtle: [semanticColors.primarySurface, semanticColors.primaryText], solid: [semanticColors.primary, semanticColors.onPrimary] },
  success: { subtle: [semanticColors.successSurface, semanticColors.successText], solid: [semanticColors.success, semanticColors.onSuccess] },
  warning: { subtle: [semanticColors.warningSurface, semanticColors.warningText], solid: [semanticColors.warning, semanticColors.onWarning] },
  error: { subtle: [semanticColors.errorSurface, semanticColors.errorText], solid: [semanticColors.error, semanticColors.onError] },
  info: { subtle: [semanticColors.infoSurface, semanticColors.infoText], solid: [semanticColors.info, semanticColors.onInfo] },
} as const

export function Badge({ tone = 'neutral', size = 'md', variant = 'subtle', icon, children, style, ...props }: BadgeProps) {
  const [backgroundColor, color] = toneColors[tone][variant]
  return <span {...props} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', padding: size === 'sm' ? '0.2rem 0.6rem' : '0.4rem 0.8rem', borderRadius: '999px', backgroundColor, color, fontSize: size === 'sm' ? '1.2rem' : '1.4rem', ...style }}>
    {icon && <span aria-hidden="true">{icon}</span>}{children}
  </span>
}
