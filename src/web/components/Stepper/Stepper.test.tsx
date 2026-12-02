import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { Stepper } from './index'

describe('Stepper', () => {
  const steps = [{ label: 'Choose' }, { label: 'Review' }, { label: 'Finish', disabled: true }]
  it('preserves informational mode and supports controlled navigation', () => {
    const onStepChange = vi.fn()
    const { rerender } = render(<Stepper steps={steps} activeStep={1} label="Steps" />)
    expect(screen.getByRole('navigation', { name: 'Steps' }).querySelectorAll('button')).toHaveLength(0)
    expect(screen.getByText('✓')).toBeInTheDocument()
    rerender(<Stepper steps={steps} activeStep={1} label="Steps" onStepChange={onStepChange} />)
    const current = screen.getByRole('button', { name: /Review/ })
    expect(current).toHaveAttribute('aria-current', 'step')
    fireEvent.click(screen.getByRole('button', { name: /Choose/ }))
    fireEvent.click(screen.getByRole('button', { name: /Finish/ }))
    expect(onStepChange).toHaveBeenCalledOnce()
    expect(onStepChange).toHaveBeenCalledWith(0)
  })
})
