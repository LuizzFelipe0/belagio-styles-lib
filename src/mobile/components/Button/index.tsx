import { ActivityIndicator, Pressable, Text, View, type PressableProps } from 'react-native'
import type { ReactNode } from 'react'
import type { ComponentSize as ButtonSize, ButtonVariant } from '../../../shared/component-types'
import { fontSizes } from '../../tokens'
import { useMobileTheme } from '../../theme'
import { styles } from './styles'

export interface ButtonProps extends Omit<PressableProps, 'children'> {
  children: string | number
  size?: ButtonSize
  variant?: ButtonVariant
  loading?: boolean
  loadingText?: string
  leftIcon?: ReactNode
  rightIcon?: ReactNode
  fullWidth?: boolean
}

export const DeleteButton = (props: ButtonProps) => <Button variant="danger" {...props} />
export const UpdateButton = (props: ButtonProps) => <Button variant="primary" {...props} />
export const AddButton = (props: ButtonProps) => <Button variant="success" {...props} />

export function Button({
  children, size = 'md', variant = 'primary', disabled, loading = false,
  loadingText, leftIcon, rightIcon, fullWidth = false,
  accessibilityLabel, accessibilityState, style, ...props
}: ButtonProps) {
  const { colors, fontFamily } = useMobileTheme()
  const inactive = Boolean(disabled || loading)
  const background = { primary: colors.primary, secondary: colors.secondary, danger: colors.error, success: colors.success, ghost: 'transparent' }
  const foreground = { primary: colors.onPrimary, secondary: colors.onSecondary, danger: colors.onError, success: colors.onSuccess, ghost: colors.primary }[variant]
  return (
    <Pressable
      {...props}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? String(children)}
      accessibilityState={{ ...accessibilityState, disabled: inactive, busy: loading }}
      disabled={inactive}
      style={state => [
        styles.base, styles[size], { backgroundColor: background[variant] },
        (variant === 'ghost' || variant === 'secondary') && { borderWidth: 1, borderColor: variant === 'ghost' ? colors.primary : colors.border },
        fullWidth && { alignSelf: 'stretch' },
        state.pressed && styles.pressed, inactive && styles.disabled,
        typeof style === 'function' ? style(state) : style,
      ]}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        {leftIcon}
        {loading && <ActivityIndicator color={foreground} />}
        <Text style={[styles.label, { color: foreground, fontFamily, fontSize: fontSizes[size] }]}>{loading ? (loadingText ?? String(children)) : children}</Text>
        {rightIcon}
      </View>
    </Pressable>
  )
}
