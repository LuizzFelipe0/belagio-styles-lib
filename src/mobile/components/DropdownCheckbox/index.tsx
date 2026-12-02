import { useEffect, useState } from 'react'
import { Text, View, type ViewProps } from 'react-native'
import type { ComponentSize } from '../../../shared/component-types'
import { useMobileTheme } from '../../theme'
import { Button } from '../Button'
import { Checkbox } from '../Checkbox'
import { Dialog } from '../Dialog'

export type DropdownCheckboxSize = ComponentSize
export interface DropdownCheckboxOption {
  value: string
  label: string
  disabled?: boolean
}
export interface DropdownCheckboxProps extends ViewProps {
  options: DropdownCheckboxOption[]
  value?: string[]
  defaultValue?: string[]
  size?: DropdownCheckboxSize
  label?: string
  placeholder?: string
  disabled?: boolean
  onChange?: (values: string[]) => void
  selectAll?: boolean
  selectAllLabel?: string
  clearLabel?: string
  emptyLabel?: string
  formatValue?: (selected: string[], options: DropdownCheckboxOption[]) => string
  maxPanelHeight?: number
}
export function DropdownCheckbox({
  options, value, defaultValue = [], size = 'md', label, placeholder = 'Select options...',
  disabled = false, onChange, selectAll = false, selectAllLabel = 'Select all', clearLabel = 'Clear',
  emptyLabel = 'No options', formatValue, maxPanelHeight, accessibilityLabel, accessibilityHint, ...props
}: DropdownCheckboxProps) {
  const { colors, fontFamily } = useMobileTheme()
  const [internal, setInternal] = useState(defaultValue)
  const [open, setOpen] = useState(false)
  const selected = value ?? internal
  const enabled = options.filter(option => !option.disabled)
  const selectedEnabled = enabled.filter(option => selected.includes(option.value))
  const update = (next: string[]) => {
    if (value === undefined) setInternal(next)
    onChange?.(next)
  }
  useEffect(() => { if (disabled) setOpen(false) }, [disabled])
  const toggle = (option: DropdownCheckboxOption) => {
    if (disabled || option.disabled) return
    update(selected.includes(option.value) ? selected.filter(item => item !== option.value) : [...selected, option.value])
  }
  const text = formatValue?.(selected, options.filter(option => selected.includes(option.value))) ??
    options.filter(option => selected.includes(option.value)).map(option => option.label).join(', ')
  const clearEnabled = () => update(selected.filter(item => !options.some(option => option.value === item && !option.disabled)))
  return (
    <View {...props}>
      <Button size={size} variant="ghost" disabled={disabled} accessibilityLabel={accessibilityLabel ?? label ?? placeholder}
        accessibilityHint={accessibilityHint} accessibilityState={{ expanded: open }} onPress={() => setOpen(true)}>
        {text || placeholder}
      </Button>
      <Dialog open={open && !disabled} onClose={() => setOpen(false)} title={label ?? placeholder} style={maxPanelHeight ? { maxHeight: maxPanelHeight } : undefined}>
        {selectAll && enabled.length > 0 && <>
          <Checkbox label={selectAllLabel} checked={selectedEnabled.length === enabled.length}
            indeterminate={selectedEnabled.length > 0 && selectedEnabled.length < enabled.length}
            onChange={checked => checked ? update([...new Set([...selected, ...enabled.map(option => option.value)])]) : clearEnabled()} />
          <Button variant="ghost" disabled={selectedEnabled.length === 0} onPress={clearEnabled}>{clearLabel}</Button>
        </>}
        {options.length === 0 && <Text style={{ color: colors.secondaryText, fontFamily }}>{emptyLabel}</Text>}
        {options.map(option => <Checkbox key={option.value} label={option.label} checked={selected.includes(option.value)} disabled={option.disabled} onChange={() => toggle(option)} />)}
      </Dialog>
    </View>
  )
}
