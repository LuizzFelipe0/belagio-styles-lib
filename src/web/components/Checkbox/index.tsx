import React, { forwardRef, useEffect, useId, useImperativeHandle, useRef, useState } from 'react'
import type { ComponentSize } from '../../../shared/component-types'
import { semanticColors } from '../../tokens'

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'onChange' | 'type'> {
  size?: ComponentSize
  label?: React.ReactNode
  description?: React.ReactNode
  indeterminate?: boolean
  onChange?: (checked: boolean) => void
  onChangeEvent?: React.ChangeEventHandler<HTMLInputElement>
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox({
  size = 'md', label, description, indeterminate = false, onChange, onChangeEvent,
  id, 'aria-describedby': describedBy, style, onFocus, onBlur, ...nativeProps
}, forwardedRef) {
  const generatedId = useId()
  const controlId = id ?? `checkbox-${generatedId}`
  const descriptionId = description ? `${controlId}-description` : undefined
  const inputRef = useRef<HTMLInputElement>(null)
  const [focused, setFocused] = useState(false)
  useImperativeHandle(forwardedRef, () => inputRef.current as HTMLInputElement, [])
  useEffect(() => { if (inputRef.current) inputRef.current.indeterminate = indeterminate })

  return (
    <div>
      <label htmlFor={controlId} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.8rem', cursor: nativeProps.disabled ? 'not-allowed' : 'pointer' }}>
        <input
          {...nativeProps}
          ref={inputRef}
          id={controlId}
          type="checkbox"
          aria-describedby={[describedBy, descriptionId].filter(Boolean).join(' ') || undefined}
          aria-checked={indeterminate ? 'mixed' : undefined}
          style={{ width: { sm: 14, md: 18, lg: 22 }[size], height: { sm: 14, md: 18, lg: 22 }[size], accentColor: semanticColors.primary, outline: focused ? `2px solid ${semanticColors.focusRing}` : undefined, outlineOffset: 2, ...style }}
          onChange={event => {
            onChange?.(event.currentTarget.checked)
            onChangeEvent?.(event)
            event.currentTarget.indeterminate = indeterminate
          }}
          onFocus={event => { setFocused(true); onFocus?.(event) }}
          onBlur={event => { setFocused(false); onBlur?.(event) }}
        />
        {label}
      </label>
      {description && <div id={descriptionId} style={{ color: semanticColors.secondaryText, marginLeft: '2.6rem' }}>{description}</div>}
    </div>
  )
})
