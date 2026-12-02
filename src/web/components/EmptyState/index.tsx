import React from 'react'
import { emptyStateStyles } from './styles'

export interface EmptyStateProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> {
  title: React.ReactNode
  description?: React.ReactNode
  action?: React.ReactNode
  secondaryAction?: React.ReactNode
  icon?: React.ReactNode
  size?: 'compact' | 'default'
  headingLevel?: 'h2' | 'h3'
}

export function EmptyState({ title, description, action, secondaryAction, icon, size = 'default', headingLevel = 'h2', style, ...props }: EmptyStateProps) {
  const Heading = headingLevel
  return (
    <section {...props} style={emptyStateStyles.root({ ...(size === 'compact' && { padding: '0.8rem' }), ...style })}>
      {icon && <div aria-hidden="true">{icon}</div>}
      <Heading style={emptyStateStyles.title}>{title}</Heading>
      {description && <p style={emptyStateStyles.description}>{description}</p>}
      {action}
      {secondaryAction}
    </section>
  )
}
