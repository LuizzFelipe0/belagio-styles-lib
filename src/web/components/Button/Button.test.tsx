import { createRef } from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { AddButton, Button, DeleteButton, UpdateButton } from './index'
import { semanticColors } from '../../tokens'
import { colors } from '../../../shared/tokens/colors'

function contrastRatio(a: string, b: string) {
  const luminance = (hex: string) => {
    const rgb = [1, 3, 5].map(index => parseInt(hex.slice(index, index + 2), 16) / 255)
      .map(channel => channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4)
    return rgb[0] * 0.2126 + rgb[1] * 0.7152 + rgb[2] * 0.0722
  }
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (light + 0.05) / (dark + 0.05)
}

describe('Button', () => {
  it('keeps readable default and preview-theme action pairs', () => {
    expect(contrastRatio(colors.green, colors.textPrimary)).toBeGreaterThanOrEqual(4.5)
    expect(contrastRatio(colors.blue, colors.textOnColor)).toBeGreaterThanOrEqual(4.5)
    expect(contrastRatio('#0b0b0c', '#ffffff')).toBeGreaterThanOrEqual(4.5)
  })
  it('renders its children with the default primary variant and medium size', () => {
    render(<Button>Salvar</Button>)

    const button = screen.getByRole('button', { name: 'Salvar' })
    expect(button).toBeEnabled()
    expect(button).toHaveStyle({ backgroundColor: semanticColors.primary })
    expect(button.style.padding).not.toBe('')
  })

  it('uses the shared medium control height', () => {
    render(<Button>Save</Button>)
    expect(screen.getByRole('button', { name: 'Save' })).toHaveStyle({ height: '42px', minHeight: '42px' })
  })

  it('calls onClick when activated', () => {
    const onClick = vi.fn()
    render(<Button onClick={onClick}>Salvar</Button>)

    fireEvent.click(screen.getByRole('button', { name: 'Salvar' }))
    expect(onClick).toHaveBeenCalledOnce()
  })

  it('disables the button and suppresses clicks while disabled or loading', () => {
    const onClick = vi.fn()
    const { rerender } = render(<Button disabled onClick={onClick}>Salvar</Button>)

    let button = screen.getByRole('button', { name: 'Salvar' })
    expect(button).toBeDisabled()
    expect(button).toHaveAttribute('aria-disabled', 'true')
    fireEvent.click(button)
    expect(onClick).not.toHaveBeenCalled()

    rerender(<Button loading onClick={onClick}>Salvar</Button>)
    button = screen.getByRole('button')
    expect(button).toBeDisabled()
    expect(button).toHaveAttribute('aria-busy', 'true')
    expect(button).toHaveTextContent('...')
    fireEvent.click(button)
    expect(onClick).not.toHaveBeenCalled()
  })

  it('applies hover and focus styles', () => {
    render(<Button>Salvar</Button>)
    const button = screen.getByRole('button', { name: 'Salvar' })

    fireEvent.mouseEnter(button)
    expect(button).toHaveStyle({ filter: 'brightness(0.82)' })
    fireEvent.focus(button)
    expect(button).toHaveStyle({ outlineOffset: '2px', outline: `2px solid ${semanticColors.focusRing}` })
    fireEvent.mouseLeave(button)
    expect(button).not.toHaveStyle({ filter: 'brightness(0.82)' })
  })

  it('forwards native and accessibility props, refs and event callbacks', () => {
    const ref = createRef<HTMLButtonElement>()
    const onFocus = vi.fn()
    const onMouseEnter = vi.fn()
    render(<Button ref={ref} type="submit" title="Submit" data-testid="action" aria-haspopup="dialog" aria-pressed={true} aria-describedby="hint" onFocus={onFocus} onMouseEnter={onMouseEnter}>Save</Button>)
    const button = screen.getByTestId('action')
    expect(ref.current).toBe(button)
    expect(button).toHaveAttribute('type', 'submit')
    expect(button).toHaveAttribute('aria-haspopup', 'dialog')
    expect(button).toHaveAttribute('aria-pressed', 'true')
    expect(button).toHaveAttribute('aria-describedby', 'hint')
    fireEvent.focus(button)
    fireEvent.mouseEnter(button)
    expect(onFocus).toHaveBeenCalledOnce()
    expect(onMouseEnter).toHaveBeenCalledOnce()
  })

  it('supports a secondary variant, icon slots, width and loading label', () => {
    const { rerender } = render(<Button variant="secondary" leftIcon={<span>*</span>} rightIcon={<span>+</span>} fullWidth>Save</Button>)
    expect(screen.getByRole('button', { name: 'Save' })).toHaveStyle({ width: '100%', backgroundColor: semanticColors.secondary })
    rerender(<Button loading loadingText="Saving" aria-label="Save">Save</Button>)
    expect(screen.getByRole('button', { name: 'Save' })).toHaveTextContent('Saving')
  })

  it.each([
    ['DeleteButton', DeleteButton, semanticColors.error],
    ['UpdateButton', UpdateButton, semanticColors.primary],
    ['AddButton', AddButton, semanticColors.success],
  ])('%s selects its intended variant', (_name, Component, backgroundColor) => {
    render(<Component>Continuar</Component>)
    expect(screen.getByRole('button', { name: 'Continuar' })).toHaveStyle({ backgroundColor })
  })
})
