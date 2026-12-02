import { createRef } from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { Checkbox } from './index'

describe('Checkbox', () => {
  it('uses native state, labels, description, indeterminate state and ref', () => {
    const ref = createRef<HTMLInputElement>()
    const onChange = vi.fn()
    const { unmount } = render(<Checkbox ref={ref} label="Scan" description="Include files" name="scan" defaultChecked onChange={onChange} />)
    const checkbox = screen.getByRole('checkbox', { name: 'Scan' }) as HTMLInputElement
    expect(ref.current).toBe(checkbox)
    expect(checkbox).toBeChecked()
    expect(checkbox).toHaveAttribute('name', 'scan')
    expect(checkbox).toHaveAccessibleDescription('Include files')
    fireEvent.click(checkbox)
    expect(onChange).toHaveBeenCalledWith(false)
    unmount()
    render(<Checkbox label="Scan" indeterminate checked={false} />)
    const mixed = screen.getByRole('checkbox', { name: 'Scan' }) as HTMLInputElement
    expect(mixed.indeterminate).toBe(true)
    expect(mixed).toHaveAttribute('aria-checked', 'mixed')
    fireEvent.click(mixed)
    expect(mixed.indeterminate).toBe(true)
  })
})
