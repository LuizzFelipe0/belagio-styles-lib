import React, { forwardRef, useEffect, useId, useImperativeHandle, useRef } from 'react'
import { semanticColors } from '../../tokens'
import { Button } from '../Button'
import { dialogStyles } from './styles'

export type DialogRegion = 'backdrop' | 'container' | 'header' | 'title' | 'description' | 'body' | 'footer' | 'closeButton'

export interface DialogProps {
  id?: string
  open: boolean
  onClose: () => void
  title: React.ReactNode
  children: React.ReactNode
  description?: React.ReactNode
  closeLabel?: string
  closeButtonColor?: string
  initialFocusRef?: React.RefObject<HTMLElement>
  className?: string
  styles?: Partial<Record<DialogRegion, React.CSSProperties>>
  style?: React.CSSProperties
  size?: 'sm' | 'md' | 'lg'
  maxWidth?: React.CSSProperties['maxWidth']
  maxHeight?: React.CSSProperties['maxHeight']
  scrollable?: boolean
  footer?: React.ReactNode
  headerActions?: React.ReactNode
  showCloseButton?: boolean
  closeOnBackdropClick?: boolean
  closeOnEscape?: boolean
}

const focusableSelector = 'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])'
const isFocusable = (element: HTMLElement) => !element.closest('[hidden], [inert], [aria-hidden="true"]') &&
  getComputedStyle(element).display !== 'none' && getComputedStyle(element).visibility !== 'hidden'
const dialogStack: HTMLElement[] = []
let previousOverflow = ''

export const Dialog = forwardRef<HTMLDivElement, DialogProps>(function Dialog({
  id, open, onClose, title, children, description, closeLabel = 'Close dialog',
  closeButtonColor = semanticColors.text, initialFocusRef, className, styles,
  style, size = 'md', maxWidth, maxHeight, scrollable = true, footer, headerActions,
  showCloseButton = true, closeOnBackdropClick = false, closeOnEscape = true,
}, forwardedRef) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose
  const closeOnEscapeRef = useRef(closeOnEscape)
  closeOnEscapeRef.current = closeOnEscape
  const titleId = useId()
  const descriptionId = useId()
  useImperativeHandle(forwardedRef, () => dialogRef.current as HTMLDivElement, [open])

  useEffect(() => {
    if (!open) return
    const dialog = dialogRef.current
    if (!dialog) return
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null
    if (dialogStack.length === 0) {
      previousOverflow = document.body.style.overflow
      document.body.style.overflow = 'hidden'
    }
    dialogStack.push(dialog)
    const initialTarget = initialFocusRef?.current ?? Array.from(dialog.querySelectorAll<HTMLElement>(focusableSelector)).find(isFocusable) ?? dialog
    initialTarget.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (dialogStack[dialogStack.length - 1] !== dialog) return
      if (event.key === 'Escape' && closeOnEscapeRef.current) {
        event.preventDefault()
        onCloseRef.current()
        return
      }
      if (event.key !== 'Tab') return
      const focusable = Array.from(dialog.querySelectorAll<HTMLElement>(focusableSelector)).filter(isFocusable)
      if (!focusable.length) {
        event.preventDefault()
        dialog.focus()
        return
      }
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && (document.activeElement === first || !dialog.contains(document.activeElement))) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && (document.activeElement === last || !dialog.contains(document.activeElement))) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      const wasTopmost = dialogStack[dialogStack.length - 1] === dialog
      const index = dialogStack.indexOf(dialog)
      if (index !== -1) dialogStack.splice(index, 1)
      if (dialogStack.length === 0) document.body.style.overflow = previousOverflow
      if (wasTopmost) {
        const topDialog = dialogStack[dialogStack.length - 1]
        if (topDialog) {
          if (previouslyFocused && topDialog.contains(previouslyFocused)) previouslyFocused.focus()
          else topDialog.focus()
        } else previouslyFocused?.focus()
      }
    }
  }, [open])

  if (!open) return null
  return (
    <div
      style={{ ...dialogStyles.backdrop, ...styles?.backdrop }}
      onMouseDown={event => {
        if (closeOnBackdropClick && event.target === event.currentTarget && dialogStack[dialogStack.length - 1] === dialogRef.current) onClose()
      }}
    >
      <div
        id={id}
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={description ? descriptionId : undefined}
        tabIndex={-1}
        className={className}
        style={{ ...dialogStyles.dialog, width: { sm: 'min(100%, 32rem)', md: 'min(100%, 48rem)', lg: 'min(100%, 72rem)' }[size], maxWidth, maxHeight, overflow: scrollable ? 'auto' : 'visible', ...styles?.container, ...style }}
      >
        <header style={{ ...dialogStyles.header, ...styles?.header }}>
          <div>
            <h2 id={titleId} style={{ ...dialogStyles.title, ...styles?.title }}>{title}</h2>
            {description && <p id={descriptionId} style={{ ...dialogStyles.description, ...styles?.description }}>{description}</p>}
          </div>
          {headerActions}
          {showCloseButton && <Button variant="ghost" size="sm" aria-label={closeLabel} onClick={onClose} style={{ ...dialogStyles.closeButton(closeButtonColor), ...styles?.closeButton }}>×</Button>}
        </header>
        <div style={{ ...dialogStyles.body, ...styles?.body }}>{children}</div>
        {footer && <footer style={{ marginTop: '1.6rem', ...styles?.footer }}>{footer}</footer>}
      </div>
    </div>
  )
})
