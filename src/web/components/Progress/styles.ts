import type React from 'react'
import { semanticColors, spacing, typography } from '../../tokens'

export const progressStyles = {
  root: (customStyle?: React.CSSProperties): React.CSSProperties => ({ width: '100%', ...customStyle }),
  track: {
    width: '100%',
    height: '3rem',
    overflow: 'hidden',
    borderRadius: spacing.radiusMd,
    backgroundColor: `var(--belagio-progress-track, ${semanticColors.mutedSurface})`,
  } as React.CSSProperties,
  fill: (percent: number, fillColor?: string): React.CSSProperties => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: `${percent}%`,
    height: '100%',
    borderRadius: spacing.radiusLg,
    backgroundColor: fillColor ?? `var(--belagio-progress-fill, ${semanticColors.success})`,
    transition: 'width 180ms ease',
  }),
  value: {
    padding: `0 ${spacing['2']}`,
    color: semanticColors.onSuccess,
    fontFamily: typography.fontFamily,
    fontSize: typography.sizeSm,
    fontWeight: typography.weightBold,
    lineHeight: 1,
    whiteSpace: 'nowrap',
  } as React.CSSProperties,
}
