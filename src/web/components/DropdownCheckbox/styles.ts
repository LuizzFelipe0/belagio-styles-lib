import type React from 'react'
import { semanticColors, tokens } from '../../tokens'

export const dropdownCheckboxStyles = {
  wrapper: {
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    gap: tokens.spacing['1'],
    width: '100%',
  } as React.CSSProperties,

  label: {
    fontFamily: tokens.typography.fontFamily,
    fontWeight: tokens.typography.weightBold,
    fontSize: tokens.typography.sizeSm,
    color: semanticColors.secondaryText,
    userSelect: 'none',
  } as React.CSSProperties,

  trigger: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: tokens.spacing['3'],
    width: '100%',
    border: `1px solid ${semanticColors.border}`,
    borderRadius: tokens.spacing.radiusMd,
    backgroundColor: semanticColors.surface,
    color: semanticColors.text,
    fontFamily: tokens.typography.fontFamily,
    fontWeight: tokens.typography.weightRegular,
    textAlign: 'left',
    cursor: 'pointer',
    outline: 'none',
    transition: 'border-color 0.2s ease, background-color 0.2s ease',
  } as React.CSSProperties,

  sizes: {
    sm: {
      padding: `${tokens.spacing['2']} ${tokens.spacing['3']}`,
      fontSize: tokens.typography.sizeSm,
    } as React.CSSProperties,
    md: {
      boxSizing: 'border-box',
      height: '42px',
      minHeight: '42px',
      padding: `0 ${tokens.spacing['4']}`,
      fontSize: tokens.typography.sizeMd,
    } as React.CSSProperties,
    lg: {
      padding: `${tokens.spacing['4']} ${tokens.spacing['5']}`,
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
      opacity: 0.4,
      cursor: 'not-allowed',
      backgroundColor: semanticColors.mutedSurface,
    } as React.CSSProperties,
  },

  value: {
    minWidth: 0,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  } as React.CSSProperties,

  placeholder: {
    color: semanticColors.tertiaryText,
  } as React.CSSProperties,

  chevron: {
    width: '0.8rem',
    height: '0.8rem',
    flexShrink: 0,
    borderRight: `1.5px solid ${semanticColors.secondaryText}`,
    borderBottom: `1.5px solid ${semanticColors.secondaryText}`,
    transform: 'rotate(45deg) translateY(-0.2rem)',
    transition: 'transform 0.2s ease',
  } as React.CSSProperties,

  chevronOpen: {
    transform: 'rotate(225deg) translate(-0.1rem, -0.1rem)',
  } as React.CSSProperties,

  panel: {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    zIndex: 20,
    display: 'flex',
    flexDirection: 'column',
    gap: tokens.spacing['1'],
    maxHeight: '24rem',
    overflowY: 'auto',
    marginTop: tokens.spacing['1'],
    padding: tokens.spacing['2'],
    border: `1px solid ${semanticColors.separator}`,
    borderRadius: tokens.spacing.radiusLg,
    backgroundColor: semanticColors.surface,
    boxShadow: '0 4px 16px rgba(0, 0, 0, 0.12)',
  } as React.CSSProperties,

  actions: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: tokens.spacing['2'],
    padding: `${tokens.spacing['1']} ${tokens.spacing['3']}`,
    borderBottom: `1px solid ${semanticColors.separator}`,
  } as React.CSSProperties,

  clearAction: {
    alignSelf: 'center',
    width: 'auto',
    border: 0,
    background: 'transparent',
    color: semanticColors.secondaryText,
    fontFamily: tokens.typography.fontFamily,
    fontSize: tokens.typography.sizeSm,
    textDecoration: 'underline',
    cursor: 'pointer',
    padding: tokens.spacing['1'],
  } as React.CSSProperties,

  option: {
    display: 'flex',
    alignItems: 'center',
    gap: tokens.spacing['3'],
    minHeight: '3.6rem',
    padding: `${tokens.spacing['2']} ${tokens.spacing['3']}`,
    borderRadius: tokens.spacing.radiusMd,
    color: semanticColors.text,
    fontFamily: tokens.typography.fontFamily,
    fontSize: tokens.typography.sizeMd,
    cursor: 'pointer',
  } as React.CSSProperties,

  optionDisabled: {
    opacity: 0.45,
    cursor: 'not-allowed',
  } as React.CSSProperties,

  checkbox: {
    width: '1.6rem',
    height: '1.6rem',
    flexShrink: 0,
    margin: 0,
    accentColor: semanticColors.primary,
    cursor: 'inherit',
  } as React.CSSProperties,
} as const

export type DropdownCheckboxSize = keyof typeof dropdownCheckboxStyles.sizes

export const getDropdownTriggerStyle = (size: DropdownCheckboxSize, disabled: boolean, hovered: boolean, focused: boolean): React.CSSProperties => ({
  ...dropdownCheckboxStyles.trigger,
  ...dropdownCheckboxStyles.sizes[size],
  ...(!disabled && hovered && !focused ? dropdownCheckboxStyles.states.hovered : {}),
  ...(!disabled && focused ? dropdownCheckboxStyles.states.focused : {}),
  ...(disabled ? dropdownCheckboxStyles.states.disabled : {}),
})
export const getDropdownValueStyle = (empty: boolean): React.CSSProperties => ({ ...dropdownCheckboxStyles.value, ...(empty ? dropdownCheckboxStyles.placeholder : {}) })
export const getDropdownChevronStyle = (open: boolean): React.CSSProperties => ({ ...dropdownCheckboxStyles.chevron, ...(open ? dropdownCheckboxStyles.chevronOpen : {}) })
export const getDropdownPanelStyle = (open: boolean): React.CSSProperties => ({ ...dropdownCheckboxStyles.panel, display: open ? 'flex' : 'none' })
export const getDropdownOptionStyle = (disabled: boolean): React.CSSProperties => ({ ...dropdownCheckboxStyles.option, ...(disabled ? dropdownCheckboxStyles.optionDisabled : {}) })
