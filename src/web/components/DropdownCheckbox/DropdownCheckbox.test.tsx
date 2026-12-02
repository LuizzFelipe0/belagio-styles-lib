import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { DropdownCheckbox, type DropdownCheckboxOption } from './index'

const options: DropdownCheckboxOption[] = [
  { value: 'design', label: 'Design' },
  { value: 'engineering', label: 'Engineering' },
  { value: 'operations', label: 'Operations', disabled: true },
]

describe('DropdownCheckbox', () => {
  it('selects enabled options in one update and keeps disabled selections when clearing', () => {
    const onChange = vi.fn()
    const options = [{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }, { value: 'locked', label: 'Locked', disabled: true }]
    render(<DropdownCheckbox options={options} defaultValue={['locked', 'off-page']} onChange={onChange} selectAll selectAllLabel="All" clearLabel="Clear enabled" />)
    fireEvent.click(screen.getByRole('button', { name: /Locked/ }))
    expect(screen.queryByRole('button', { name: 'Clear enabled' })).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole('checkbox', { name: 'All' }))
    expect(onChange).toHaveBeenCalledTimes(1)
    expect(onChange).toHaveBeenLastCalledWith(['locked', 'off-page', 'a', 'b'])
    const clearAction = screen.getByRole('button', { name: 'Clear enabled' })
    expect(clearAction).toHaveStyle({ width: 'auto', background: 'transparent' })
    fireEvent.click(clearAction)
    expect(onChange).toHaveBeenLastCalledWith(['locked', 'off-page'])
    expect(screen.queryByRole('button', { name: 'Clear enabled' })).not.toBeInTheDocument()
  })
  it('opens the options panel and shows the placeholder when nothing is selected', () => {
    render(<DropdownCheckbox options={options} aria-label="Teams" />)

    const trigger = screen.getByRole('button', { name: 'Teams' })
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByRole('checkbox', { name: 'Design' })).not.toBeInTheDocument()

    fireEvent.click(trigger)
    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText('Select options...')).toBeInTheDocument()
    expect(screen.getByRole('checkbox', { name: 'Design' })).toBeVisible()
  })

  it('uses the shared medium control height', () => {
    render(<DropdownCheckbox options={options} aria-label="Teams" />)
    expect(screen.getByRole('button', { name: 'Teams' })).toHaveStyle({ height: '42px', minHeight: '42px' })
  })

  it('updates its uncontrolled selection and reports the selected values', () => {
    const onChange = vi.fn()
    render(<DropdownCheckbox options={options} label="Teams" onChange={onChange} />)

    fireEvent.click(screen.getByRole('button', { name: /Teams/ }))
    const design = screen.getByRole('checkbox', { name: 'Design' })
    fireEvent.click(design)

    expect(design).toBeChecked()
    expect(screen.getByRole('button', { name: /Design/ })).toHaveTextContent('Design')
    expect(onChange).toHaveBeenLastCalledWith(['design'])

    fireEvent.click(design)
    expect(design).not.toBeChecked()
    expect(onChange).toHaveBeenLastCalledWith([])
  })

  it('supports an initial selection and disabled options', () => {
    render(<DropdownCheckbox options={options} defaultValue={['engineering']} label="Teams" />)

    fireEvent.click(screen.getByRole('button', { name: /Teams/ }))
    expect(screen.getByRole('checkbox', { name: 'Engineering' })).toBeChecked()
    expect(screen.getByRole('checkbox', { name: 'Operations' })).toBeDisabled()
  })

  it('supports controlled values', () => {
    const onChange = vi.fn()
    const { rerender } = render(
      <DropdownCheckbox options={options} value={[]} label="Teams" onChange={onChange} />,
    )

    fireEvent.click(screen.getByRole('button', { name: /Teams/ }))
    fireEvent.click(screen.getByRole('checkbox', { name: 'Design' }))
    expect(onChange).toHaveBeenCalledWith(['design'])
    expect(screen.getByRole('checkbox', { name: 'Design' })).not.toBeChecked()

    rerender(<DropdownCheckbox options={options} value={['design']} label="Teams" onChange={onChange} />)
    expect(screen.getByRole('checkbox', { name: 'Design' })).toBeChecked()
  })

  it('closes on Escape and returns focus to the trigger', () => {
    render(<DropdownCheckbox options={options} aria-label="Teams" />)

    const trigger = screen.getByRole('button', { name: 'Teams' })
    fireEvent.click(trigger)
    fireEvent.focus(screen.getByRole('checkbox', { name: 'Design' }))
    fireEvent.keyDown(screen.getByRole('checkbox', { name: 'Design' }), { key: 'Escape' })

    expect(trigger).toHaveAttribute('aria-expanded', 'false')
    expect(trigger).toHaveFocus()
  })

  it('closes when the user clicks outside and cannot open while disabled', () => {
    const { rerender } = render(<DropdownCheckbox options={options} aria-label="Teams" />)

    fireEvent.click(screen.getByRole('button', { name: 'Teams' }))
    fireEvent.mouseDown(document.body)
    expect(screen.getByRole('button', { name: 'Teams' })).toHaveAttribute('aria-expanded', 'false')

    rerender(<DropdownCheckbox options={options} aria-label="Teams" disabled />)
    const trigger = screen.getByRole('button', { name: 'Teams' })
    expect(trigger).toBeDisabled()
    fireEvent.click(trigger)
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
  })
})
