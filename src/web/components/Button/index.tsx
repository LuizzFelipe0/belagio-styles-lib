import React, { forwardRef, useState } from 'react'
import type { ComponentSize as ButtonSize, ButtonVariant } from '../../../shared/component-types'
import { getButtonStyle } from './styles'

export interface ButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'size'> {
  variant?: ButtonVariant
  size?: ButtonSize
  loading?: boolean
  loadingText?: string
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  fullWidth?: boolean
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button({
  type = 'button', variant = 'primary', size = 'md', disabled = false,
  loading = false, loadingText, leftIcon, rightIcon, fullWidth = false,
  children, onMouseEnter, onMouseLeave, onFocus, onBlur, onClick, style,
  ...nativeProps
}, ref) {
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const isInert = disabled || loading

  return (
    <button
      {...nativeProps}
      ref={ref}
      type={type}
      style={{ ...getButtonStyle({ variant, size, disabled, loading, hovered, focused, customStyle: style }), ...(fullWidth && { width: '100%' }) }}
      disabled={isInert}
      aria-disabled={isInert || undefined}
      aria-busy={loading || undefined}
      onClick={isInert ? undefined : onClick}
      onMouseEnter={(event) => { setHovered(true); onMouseEnter?.(event) }}
      onMouseLeave={(event) => { setHovered(false); onMouseLeave?.(event) }}
      onFocus={(event) => { setFocused(true); onFocus?.(event) }}
      onBlur={(event) => { setFocused(false); onBlur?.(event) }}
    >
      {leftIcon && <span aria-hidden="true">{leftIcon}</span>}
      {loading ? (loadingText ?? '...') : children}
      {rightIcon && <span aria-hidden="true">{rightIcon}</span>}
    </button>
  )
})

export const DeleteButton = (props: Partial<ButtonProps>) => <Button variant="danger" {...props} />
export const UpdateButton = (props: Partial<ButtonProps>) => <Button variant="primary" {...props} />
export const AddButton = (props: Partial<ButtonProps>) => <Button variant="success" {...props} />
