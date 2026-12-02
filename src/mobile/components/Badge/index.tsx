import type { ReactNode } from 'react'
import { View, type ViewProps } from 'react-native'
import { Content } from '../../internal/Content'
import { useMobileTheme } from '../../theme'

export type BadgeTone = 'neutral' | 'primary' | 'success' | 'warning' | 'error' | 'info'
export interface BadgeProps extends ViewProps {
  tone?: BadgeTone
  size?: 'sm' | 'md'
  variant?: 'subtle' | 'solid'
  icon?: ReactNode
  children: ReactNode
}
export function Badge({ tone = 'neutral', size = 'md', variant = 'subtle', icon, children, style, ...props }: BadgeProps) {
  const { colors, fontFamily } = useMobileTheme()
  const palette = {
    neutral: [colors.neutralSurface, colors.neutralText, colors.neutralText, colors.surface],
    primary: [colors.primarySurface, colors.primaryText, colors.primary, colors.onPrimary],
    success: [colors.successSurface, colors.successText, colors.success, colors.onSuccess],
    warning: [colors.warningSurface, colors.warningText, colors.warning, colors.onWarning],
    error: [colors.errorSurface, colors.errorText, colors.error, colors.onError],
    info: [colors.infoSurface, colors.infoText, colors.info, colors.onInfo],
  }[tone]
  const [backgroundColor, color] = variant === 'subtle' ? palette.slice(0, 2) : palette.slice(2)
  return <View {...props} style={[{ flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', gap: 4, paddingHorizontal: size === 'sm' ? 6 : 8, paddingVertical: size === 'sm' ? 2 : 4, borderRadius: 999, backgroundColor }, style]}>
    {icon != null && <View accessible={false}><Content style={{ color, fontFamily, fontSize: size === 'sm' ? 12 : 14 }}>{icon}</Content></View>}
    <Content style={{ color, fontFamily, fontSize: size === 'sm' ? 12 : 14 }}>{children}</Content>
  </View>
}
