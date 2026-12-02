import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Progress } from './index'

describe('Progress', () => {
  it('uses exact fill width for small values and clamps invalid input', () => {
    const { rerender } = render(<Progress label="Scan" value={1} />)
    const progress = screen.getByRole('progressbar', { name: 'Scan' })
    expect(progress).toHaveAttribute('aria-valuenow', '1')
    expect(progress.firstElementChild?.firstElementChild).toHaveStyle({ width: '1%' })
    expect(progress.querySelector('span')).toHaveTextContent('1%')
    rerender(<Progress label="Scan" value={Number.NaN} max={-1} />)
    expect(progress).not.toHaveAttribute('aria-valuenow')
    rerender(<Progress label="Scan" value={200} max={100} />)
    expect(progress).toHaveAttribute('aria-valuenow', '100')
    expect(progress.firstElementChild?.firstElementChild).toHaveStyle({ width: '100%' })
  })

  it('does not invent a numeric value when progress is unknown', () => {
    render(<Progress label="Scanning" indeterminate size="sm" />)
    const progress = screen.getByRole('progressbar', { name: 'Scanning' })
    expect(progress).not.toHaveAttribute('aria-valuenow')
    expect(progress).not.toHaveAttribute('aria-valuetext')
  })
})
