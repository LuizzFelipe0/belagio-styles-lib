import { act, fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { Dialog } from './index'

describe('Dialog', () => {
  it('keeps backdrop dismissal opt-in and distinguishes content interactions', () => {
    const onClose = vi.fn()
    const { rerender } = render(<Dialog open title="Audit" onClose={onClose}><button>Inside</button></Dialog>)
    const dialog = screen.getByRole('dialog')
    fireEvent.mouseDown(dialog.parentElement!)
    expect(onClose).not.toHaveBeenCalled()
    rerender(<Dialog open title="Audit" onClose={onClose} closeOnBackdropClick><button>Inside</button></Dialog>)
    fireEvent.mouseDown(dialog)
    expect(onClose).not.toHaveBeenCalled()
    fireEvent.mouseDown(dialog.parentElement!)
    expect(onClose).toHaveBeenCalledOnce()
  })

  it('exposes regions and options while restoring focus and document scrolling', () => {
    const onClose = vi.fn()
    const { rerender } = render(<><button>Open</button><Dialog open id="audit" title="Audit" onClose={onClose} styles={{ backdrop: { backgroundColor: 'navy' }, body: { padding: 12 }, footer: { marginTop: 20 } }} footer={<button>Done</button>} showCloseButton={false} closeOnEscape={false}>Details</Dialog></>)
    const dialog = screen.getByRole('dialog')
    expect(dialog).toHaveAttribute('id', 'audit')
    expect(dialog.parentElement?.style.backgroundColor).toBe('navy')
    expect(screen.getByText('Details')).toHaveStyle({ padding: '12px' })
    expect(screen.getByText('Done').parentElement).toHaveStyle({ marginTop: '20px' })
    expect(document.body.style.overflow).toBe('hidden')
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(onClose).not.toHaveBeenCalled()
    rerender(<><button>Open</button><Dialog open title="Audit" onClose={onClose}>Details</Dialog></>)
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(onClose).toHaveBeenCalledOnce()
    rerender(<><button>Open</button><Dialog open={false} title="Audit" onClose={onClose}>Details</Dialog></>)
    expect(document.body.style.overflow).toBe('')
  })

  it('does not move focus behind a topmost dialog when an underlying dialog closes', () => {
    const close = vi.fn()
    const { rerender } = render(<><Dialog open title="First" onClose={close}>First body</Dialog><Dialog open title="Second" onClose={close}><button>Top action</button></Dialog></>)
    const topAction = screen.getByRole('button', { name: 'Top action' })
    act(() => topAction.focus())
    expect(topAction).toHaveFocus()
    rerender(<><Dialog open={false} title="First" onClose={close}>First body</Dialog><Dialog open title="Second" onClose={close}><button>Top action</button></Dialog></>)
    expect(topAction).toHaveFocus()
  })

  it('keeps modal order when an underlying dialog changes its Escape policy', () => {
    const closeFirst = vi.fn()
    const closeSecond = vi.fn()
    const { rerender } = render(<><Dialog open title="First" onClose={closeFirst}>First body</Dialog><Dialog open title="Second" onClose={closeSecond}>Second body</Dialog></>)
    rerender(<><Dialog open title="First" closeOnEscape={false} onClose={closeFirst}>First body</Dialog><Dialog open title="Second" onClose={closeSecond}>Second body</Dialog></>)
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(closeFirst).not.toHaveBeenCalled()
    expect(closeSecond).toHaveBeenCalledOnce()
  })
})
