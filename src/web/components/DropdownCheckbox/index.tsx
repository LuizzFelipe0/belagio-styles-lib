import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import { dropdownCheckboxStyles, getDropdownChevronStyle, getDropdownOptionStyle, getDropdownPanelStyle, getDropdownTriggerStyle, getDropdownValueStyle, type DropdownCheckboxSize } from './styles'
import { Checkbox } from '../Checkbox'

export interface DropdownCheckboxOption {
  value: string
  label: string
  disabled?: boolean
}

export type { DropdownCheckboxSize } from './styles'

export interface DropdownCheckboxProps {
  options: DropdownCheckboxOption[]
  value?: string[]
  defaultValue?: string[]
  size?: DropdownCheckboxSize
  label?: string
  placeholder?: string
  disabled?: boolean
  onChange?: (selectedValues: string[]) => void
  'aria-label'?: string
  selectAll?: boolean
  selectAllLabel?: string
  clearLabel?: string
  emptyLabel?: string
  groupLabel?: string
  formatValue?: (selectedValues: string[], selectedOptions: DropdownCheckboxOption[]) => string
  maxPanelHeight?: React.CSSProperties['maxHeight']
  className?: string
  style?: React.CSSProperties
}

export const DropdownCheckbox = ({
  options,
  value,
  defaultValue = [],
  size = 'md',
  label,
  placeholder = 'Select options...',
  disabled = false,
  onChange,
  'aria-label': ariaLabel,
  selectAll = false,
  selectAllLabel = 'Select all',
  clearLabel = 'Clear',
  emptyLabel = 'No options',
  groupLabel,
  formatValue,
  maxPanelHeight,
  className,
  style,
}: DropdownCheckboxProps) => {
  const [internalValue, setInternalValue] = useState(defaultValue)
  const [open, setOpen] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const id = useId()
  const labelId = `${id}-label`
  const valueId = `${id}-value`
  const optionsId = `${id}-options`

  const selectedValues = value ?? internalValue
  const selectedLabels = options
    .filter((option) => selectedValues.includes(option.value))
    .map((option) => option.label)
  const displayValue = formatValue?.(selectedValues, options.filter(option => selectedValues.includes(option.value))) ??
    (selectedLabels.length > 0 ? selectedLabels.join(', ') : placeholder)
  const enabledOptions = options.filter(option => !option.disabled)
  const enabledSelected = enabledOptions.filter(option => selectedValues.includes(option.value))
  const allSelected = enabledOptions.length > 0 && enabledSelected.length === enabledOptions.length
  const someSelected = enabledSelected.length > 0 && !allSelected

  const triggerStyle = getDropdownTriggerStyle(size, disabled, hovered, focused)

  useEffect(() => {
    if (!open) return

    const handleOutsideMouseDown = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }

    document.addEventListener('mousedown', handleOutsideMouseDown)
    return () => document.removeEventListener('mousedown', handleOutsideMouseDown)
  }, [open])

  useEffect(() => { if (disabled) setOpen(false) }, [disabled])

  const updateSelection = (nextValues: string[]) => {
    if (value === undefined) setInternalValue(nextValues)
    onChange?.(nextValues)
  }

  const selectEnabled = () => updateSelection([...new Set([...selectedValues, ...enabledOptions.map(option => option.value)])])
  const clearEnabled = () => updateSelection(selectedValues.filter(selected => !options.some(option => option.value === selected && !option.disabled)))

  const toggleValue = (option: DropdownCheckboxOption) => {
    if (disabled || option.disabled) return

    const nextValues = selectedValues.includes(option.value)
      ? selectedValues.filter((selectedValue) => selectedValue !== option.value)
      : [...selectedValues, option.value]

    updateSelection(nextValues)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape' && open) {
      event.preventDefault()
      setOpen(false)
      triggerRef.current?.focus()
    }
  }

  return (
    <div ref={rootRef} className={className} style={{ ...dropdownCheckboxStyles.wrapper, ...style }} onKeyDown={handleKeyDown}>
      {label && <span id={labelId} style={dropdownCheckboxStyles.label}>{label}</span>}

      <button
        ref={triggerRef}
        type="button"
        disabled={disabled}
        aria-disabled={disabled}
        aria-expanded={open}
        aria-controls={optionsId}
        aria-label={!label ? ariaLabel : undefined}
        aria-labelledby={label ? `${labelId} ${valueId}` : undefined}
        style={triggerStyle}
        onClick={() => setOpen((isOpen) => !isOpen)}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
      >
        <span
          id={valueId}
          style={getDropdownValueStyle(selectedLabels.length === 0)}
        >
          {displayValue}
        </span>
        <span
          aria-hidden="true"
          style={getDropdownChevronStyle(open)}
        />
      </button>

      <div
        id={optionsId}
        role="group"
        aria-label={groupLabel ?? `${label ?? ariaLabel ?? 'Dropdown'} options`}
        hidden={!open}
        style={{ ...getDropdownPanelStyle(open), maxHeight: maxPanelHeight ?? dropdownCheckboxStyles.panel.maxHeight }}
      >
        {selectAll && enabledOptions.length > 0 && <div style={dropdownCheckboxStyles.actions}>
          <Checkbox label={selectAllLabel} checked={allSelected} indeterminate={someSelected} onChange={checked => checked ? selectEnabled() : clearEnabled()} />
          {enabledSelected.length > 0 && <button type="button" style={dropdownCheckboxStyles.clearAction} onClick={clearEnabled}>{clearLabel}</button>}
        </div>}
        {options.length === 0 && <span>{emptyLabel}</span>}
        {options.map((option) => (
          <div
            key={option.value}
            style={getDropdownOptionStyle(Boolean(option.disabled))}
          >
            <Checkbox
              value={option.value}
              checked={selectedValues.includes(option.value)}
              disabled={disabled || option.disabled}
              label={option.label}
              onChange={() => toggleValue(option)}
            />
          </div>
        ))}
      </div>
    </div>
  )
}
