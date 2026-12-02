import { ActivityIndicator, Text, View, type ViewProps } from 'react-native'
import { useMobileTheme } from '../../theme'
import { styles } from './styles'

export interface ProgressProps extends ViewProps {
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
  const { colors, fontFamily } = useMobileTheme()
  const unknown = indeterminate || value === undefined || !Number.isFinite(value) || !Number.isFinite(max) || max <= 0
  const safeMax = Number.isFinite(max) && max > 0 ? max : 100
  const current = Number.isFinite(value) ? Math.min(Math.max(value!, 0), safeMax) : 0
  const percent = Math.round(current / safeMax * 100)
  const text = unknown ? undefined : formatValue?.(current, safeMax) ?? `${percent}%`
  const fill = fillColor ?? { primary: colors.primary, success: colors.success, warning: colors.warning, error: colors.error, info: colors.info }[tone]
  const foreground = { primary: colors.onPrimary, success: colors.onSuccess, warning: colors.onWarning, error: colors.onError, info: colors.onInfo }[tone]
  const outside = valuePlacement === 'outside' || size === 'sm' || percent < 12 || fillColor != null
  return (
    <View {...props} accessible accessibilityRole="progressbar" accessibilityLabel={label}
      accessibilityValue={unknown ? undefined : { min: 0, max: safeMax, now: current, text }} style={[{ width: '100%' }, style]}>
      <View style={[styles.track, { height: { sm: 8, md: 16, lg: 30 }[size], backgroundColor: colors.mutedSurface }]}>
        {unknown ? <ActivityIndicator color={fill} accessibilityLabel={label} /> : <View style={[styles.fill, { width: `${percent}%`, backgroundColor: fill }]}>
          {showValue && !outside && percent > 0 && <Text numberOfLines={1} style={{ color: foreground, fontFamily }}>{text}</Text>}
        </View>}
      </View>
      {!unknown && showValue && outside && <Text accessibilityElementsHidden style={{ color: colors.text, fontFamily }}>{text}</Text>}
    </View>
  )
}
