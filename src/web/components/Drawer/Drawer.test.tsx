import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { Drawer } from './index'

describe('Drawer', () => {
  it('uses dialog interaction and places a panel on the right', () => {
    const onClose = vi.fn()
    render(<Drawer open title="Filters" onClose={onClose} placement="right"><button>Apply</button></Drawer>)
    const panel = screen.getByRole('dialog', { name: 'Filters' })
    expect(panel.parentElement).toHaveStyle({ justifyContent: 'flex-end' })
    fireEvent.mouseDown(panel)
    expect(onClose).not.toHaveBeenCalled()
    fireEvent.mouseDown(panel.parentElement!)
    expect(onClose).toHaveBeenCalledOnce()
  })
})
