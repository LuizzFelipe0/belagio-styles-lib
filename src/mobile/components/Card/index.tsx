import type { ReactNode } from 'react'
import { Image, Pressable, View, type ImageSourcePropType, type PressableProps, type ViewProps } from 'react-native'
import { Content } from '../../internal/Content'
import type { ComponentSize as CardSize, CardVariant } from '../../../shared/component-types'
import { useMobileTheme } from '../../theme'
import { styles } from './styles'

export interface CardProps extends ViewProps {
  variant?: CardVariant
  size?: CardSize
  hasHeader?: boolean
  title?: ReactNode
  headerIcon?: ImageSourcePropType
  headerIconAlt?: string
  description?: ReactNode
  headerActions?: ReactNode
  footer?: ReactNode
  children?: ReactNode
  onPress?: PressableProps['onPress']
  disabled?: boolean
}

export function Card({
  variant = 'raised', size = 'sm', hasHeader, title, headerIcon, headerIconAlt,
  description, headerActions, footer, children, onPress, disabled = false, style, accessibilityState, ...props
}: CardProps) {
  const { colors, fontFamily } = useMobileTheme()
  const hasActionSlots = headerActions != null || footer != null
  const cardStyle = [
    styles.base, styles[size], styles[variant],
    { backgroundColor: colors.surface, borderColor: colors.border },
    disabled && styles.disabled, style,
  ]
  const heading = title ? <Content style={[styles.title, { color: colors.text, fontFamily }]}>{title}</Content> : null
  const body = (
    <>
      {(hasHeader || headerActions != null) && (
        <View style={[styles.header, { borderColor: colors.border }]}>
          {headerIcon && <Image source={headerIcon} accessible={Boolean(headerIconAlt)} accessibilityLabel={headerIconAlt} style={styles.icon} />}
          {heading}
        </View>
      )}
      {children ?? (
        <View style={styles.content}>
          {!hasHeader && headerActions == null && heading}
          {description ? <Content style={[styles.description, { color: colors.secondaryText, fontFamily }]}>{description}</Content> : null}
        </View>
      )}
    </>
  )
  if (onPress) {
    if (hasActionSlots) return (
      <View {...props} style={cardStyle}>
        <Pressable accessibilityRole="button" accessibilityLabel={props.accessibilityLabel}
          accessibilityState={{ ...accessibilityState, disabled }} onPress={onPress} disabled={disabled}
          style={({ pressed }) => pressed && styles.pressed}>{body}</Pressable>
        {headerActions != null && <View>{headerActions}</View>}
        {footer != null && <View>{footer}</View>}
      </View>
    )
    return (
      <Pressable {...props} accessibilityRole="button" accessibilityState={{ ...accessibilityState, disabled }}
        onPress={onPress} disabled={disabled} style={({ pressed }) => [cardStyle, pressed && styles.pressed]}>
        {body}
      </Pressable>
    )
  }
  return <View {...props} accessibilityState={accessibilityState} style={cardStyle}>{body}{headerActions}{footer}</View>
}
