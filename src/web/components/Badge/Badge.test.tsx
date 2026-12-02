import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Badge } from './index'
import { semanticColors } from '../../tokens'

describe('Badge', () => {
  it('renders semantic tone without announcing status by default', () => {
    render(<Badge tone="warning" size="sm" icon="!" data-testid="badge">Pending</Badge>)
    const badge = screen.getByTestId('badge')
    expect(badge).toHaveStyle({ backgroundColor: semanticColors.warningSurface, color: semanticColors.warningText })
    expect(badge).not.toHaveAttribute('role')
    expect(badge.querySelector('[aria-hidden="true"]')).toHaveTextContent('!')
  })
})
