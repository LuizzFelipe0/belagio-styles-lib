import { colors } from '../../shared/tokens/colors'

export const semanticColors = {
  primary: `var(--belagio-color-primary, ${colors.blue})`,
  onPrimary: `var(--belagio-color-on-primary, ${colors.textOnColor})`,
  secondary: `var(--belagio-color-secondary, ${colors.surface})`,
  onSecondary: `var(--belagio-color-on-secondary, ${colors.textPrimary})`,
  surface: `var(--belagio-color-surface, ${colors.surface})`,
  background: `var(--belagio-color-background, #ffffff)`,
  mutedSurface: `var(--belagio-color-muted-surface, #f6f8fe)`,
  border: `var(--belagio-color-border, ${colors.border})`,
  separator: `var(--belagio-color-separator, ${colors.separator})`,
  text: `var(--belagio-color-text, ${colors.textPrimary})`,
  secondaryText: `var(--belagio-color-secondary-text, ${colors.textSecondary})`,
  tertiaryText: `var(--belagio-color-tertiary-text, #8994a7)`,
  disabledText: `var(--belagio-color-disabled-text, #8e99ad)`,
  focusRing: `var(--belagio-color-focus-ring, ${colors.blue})`,
  backdrop: 'var(--belagio-color-backdrop, rgba(0, 0, 0, 0.45))',
  success: `var(--belagio-color-success, ${colors.green})`,
  onSuccess: `var(--belagio-color-on-success, ${colors.textPrimary})`,
  warning: `var(--belagio-color-warning, ${colors.orange})`,
  onWarning: `var(--belagio-color-on-warning, ${colors.textPrimary})`,
  error: `var(--belagio-color-error, ${colors.red})`,
  onError: `var(--belagio-color-on-error, ${colors.textOnColor})`,
  info: `var(--belagio-color-info, ${colors.blue})`,
  onInfo: `var(--belagio-color-on-info, ${colors.textOnColor})`,
} as const

export type SemanticColorToken = keyof typeof semanticColors
