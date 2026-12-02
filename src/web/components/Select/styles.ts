import type React from 'react'
import { semanticColors, tokens } from '../../tokens'

export type SelectSize = keyof typeof selectStyles.sizes

export const selectStyles = {

  wrapper: {
    display:       'flex',
    flexDirection: 'column',
    gap:           tokens.spacing['1'],
    width:         '100%',
  } as React.CSSProperties,

  label: {
    fontFamily: tokens.typography.fontFamily,
    fontWeight: tokens.typography.weightBold,
    fontSize:   tokens.typography.sizeSm,
    color:      semanticColors.secondaryText,
    userSelect: 'none',
  } as React.CSSProperties,

  base: {
    fontFamily:      tokens.typography.fontFamily,
    fontWeight:      tokens.typography.weightRegular,
    borderRadius:    tokens.spacing.radiusMd,
    border:          `1px solid ${semanticColors.border}`,
    backgroundColor: semanticColors.surface,
    color:           semanticColors.text,
    outline:         'none',
    width:           '100%',
    cursor:          'pointer',
    transition:      'border-color 0.2s ease',
    appearance:      'none',
  } as React.CSSProperties,

  sizes: {
    sm: {
      padding:  `${tokens.spacing['2']} ${tokens.spacing['3']}`,
      fontSize: tokens.typography.sizeSm,
    } as React.CSSProperties,

    md: {
      boxSizing: 'border-box',
      height:    '42px',
      minHeight: '42px',
      padding:  `0 ${tokens.spacing['4']}`,
      fontSize: tokens.typography.sizeMd,
    } as React.CSSProperties,

    lg: {
      padding:  `${tokens.spacing['4']} ${tokens.spacing['5']}`,
      fontSize: tokens.typography.sizeLg,
    } as React.CSSProperties,
  },

  states: {
    hovered: {
      borderColor: semanticColors.tertiaryText,
    } as React.CSSProperties,

    focused: {
      borderColor: semanticColors.focusRing,
      outline: `2px solid ${semanticColors.focusRing}`,
      outlineOffset: '2px',
    } as React.CSSProperties,

    disabled: {
      opacity:         0.4,
      cursor:          'not-allowed',
      backgroundColor: semanticColors.mutedSurface,
    } as React.CSSProperties,
  },

} as const

export const getSelectStyle = ({ size, disabled, hovered, focused, customStyle }: {
  size: SelectSize
  disabled: boolean
  hovered: boolean
  focused: boolean
  customStyle?: React.CSSProperties
}): React.CSSProperties => ({
  ...selectStyles.base,
  ...selectStyles.sizes[size],
  ...(!disabled && hovered && !focused ? selectStyles.states.hovered : {}),
  ...(!disabled && focused ? selectStyles.states.focused : {}),
  ...(disabled ? selectStyles.states.disabled : {}),
  ...customStyle,
})
