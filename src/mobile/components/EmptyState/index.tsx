import type { ReactNode } from 'react'
import { View, type ViewProps } from 'react-native'
import { Content } from '../../internal/Content'
import { styles } from '../../internal/styles'

export interface EmptyStateProps extends ViewProps {
  title: ReactNode
  description?: ReactNode
  action?: ReactNode
  secondaryAction?: ReactNode
  icon?: ReactNode
  size?: 'compact' | 'default'
}
export function EmptyState({ title, description, action, secondaryAction, icon, size = 'default', style, ...props }: EmptyStateProps) {
  return (
    <View {...props} style={[styles.stack, size === 'compact' && { padding: 8 }, style]}>
      {icon}
      <Content accessibilityRole="header" style={styles.heading}>{title}</Content>
      <Content>{description}</Content>
      {action}
      {secondaryAction}
    </View>
  )
}
