import React, { forwardRef, useState } from 'react'
import type { ComponentSize as CardSize, CardVariant } from '../../../shared/component-types'
import { cardStyles, getCardStyle } from './styles'

export interface CardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  variant?: CardVariant
  size?: CardSize
  hasHeader?: boolean
  title?: React.ReactNode
  headerIcon?: string
  headerIconAlt?: string
  description?: React.ReactNode
  headerActions?: React.ReactNode
  footer?: React.ReactNode
  disabled?: boolean
}

export const Card = forwardRef<HTMLDivElement, CardProps>(function Card({
  variant = 'raised', size = 'sm', hasHeader = false, title, headerIcon,
  headerIconAlt = '', description, headerActions, footer, children,
  onClick, onKeyDown, onKeyUp, onMouseEnter, onMouseLeave, onFocus, onBlur,
  disabled = false, style, 'aria-label': ariaLabel, ...nativeProps
}, ref) {
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const isClickable = Boolean(onClick) && !disabled
  const hasActionSlots = headerActions != null || footer != null
  const hasVisibleHeader = hasHeader || headerActions != null

  const handleKeyDown: React.KeyboardEventHandler<HTMLDivElement> = event => {
    if (isClickable && event.target === event.currentTarget && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault()
      if (event.key === 'Enter') event.currentTarget.click()
    }
    onKeyDown?.(event)
  }
  const handleKeyUp: React.KeyboardEventHandler<HTMLDivElement> = event => {
    if (isClickable && event.target === event.currentTarget && event.key === ' ') {
      event.preventDefault()
      event.currentTarget.click()
    }
    onKeyUp?.(event)
  }
  const main = (
    <>
      {hasVisibleHeader && (
        <div style={cardStyles.header.root}>
          {headerIcon && <img src={headerIcon} alt={headerIconAlt} style={cardStyles.header.icon} />}
          {title && <span style={cardStyles.header.title}>{title}</span>}
        </div>
      )}
      {children ?? (
        <>
          {!hasVisibleHeader && title && <div style={cardStyles.inner.title}>{title}</div>}
          {description && <div style={cardStyles.inner.description}>{description}</div>}
        </>
      )}
    </>
  )

  return (
    <div
      {...nativeProps}
      ref={ref}
      style={{ ...getCardStyle({ variant, size, clickable: isClickable, disabled, hovered, focused }), ...style }}
      role={isClickable && !hasActionSlots ? 'button' : nativeProps.role}
      tabIndex={isClickable && !hasActionSlots ? (nativeProps.tabIndex ?? 0) : nativeProps.tabIndex}
      aria-label={hasActionSlots && isClickable ? undefined : ariaLabel}
      aria-disabled={disabled || nativeProps['aria-disabled']}
      onClick={isClickable && !hasActionSlots ? onClick : undefined}
      onKeyDown={!hasActionSlots ? handleKeyDown : undefined}
      onKeyUp={!hasActionSlots ? handleKeyUp : undefined}
      onMouseEnter={event => { setHovered(true); onMouseEnter?.(event) }}
      onMouseLeave={event => { setHovered(false); onMouseLeave?.(event) }}
      onFocus={event => { setFocused(true); onFocus?.(event) }}
      onBlur={event => { setFocused(false); onBlur?.(event) }}
    >
      {hasActionSlots && isClickable
        ? <div role="button" tabIndex={0} aria-label={ariaLabel} onClick={onClick} onKeyDown={handleKeyDown} onKeyUp={handleKeyUp}>{main}</div>
        : main}
      {headerActions != null && <div>{headerActions}</div>}
      {footer != null && <div style={{ marginTop: '1.6rem' }}>{footer}</div>}
    </div>
  )
})
