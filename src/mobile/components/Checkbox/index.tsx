import { useState, type ReactNode } from 'react'
import { Pressable, Text, View, type PressableProps } from 'react-native'
import type { ComponentSize } from '../../../shared/component-types'
import { Content } from '../../internal/Content'
import { useMobileTheme } from '../../theme'

interface CheckboxBaseProps extends Omit<PressableProps, 'onPress' | 'children' | 'accessibilityLabel'> {
  checked?: boolean
  defaultChecked?: boolean
  indeterminate?: boolean
  disabled?: boolean
  description?: string
  size?: ComponentSize
  onChange?: (checked: boolean) => void
}
export type CheckboxProps = CheckboxBaseProps & (
  { label: string | number; accessibilityLabel?: string } |
  { label: ReactNode; accessibilityLabel: string }
)

export function Checkbox({ checked, defaultChecked = false, indeterminate = false, disabled = false, label, description, size = 'md', onChange, accessibilityLabel, accessibilityHint, ...props }: CheckboxProps) {
  const [internal, setInternal] = useState(defaultChecked)
  const selected = checked ?? internal
  const { colors, fontFamily } = useMobileTheme()
  return (
    <View>
      <Pressable {...props} accessibilityRole="checkbox" accessibilityLabel={accessibilityLabel ?? String(label)} accessibilityHint={[accessibilityHint, description].filter(Boolean).join('. ') || undefined} accessibilityState={{ ...props.accessibilityState, checked: indeterminate ? 'mixed' : selected, disabled }}
        disabled={disabled} onPress={() => { if (checked === undefined) setInternal(!selected); onChange?.(!selected) }}
        style={state => [{ minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: 8 }, typeof props.style === 'function' ? props.style(state) : props.style]}>
        <View style={{ width: { sm: 16, md: 20, lg: 24 }[size], height: { sm: 16, md: 20, lg: 24 }[size], borderWidth: 1, borderColor: colors.border, backgroundColor: selected || indeterminate ? colors.primary : colors.surface, alignItems: 'center', justifyContent: 'center' }}>
          {(selected || indeterminate) && <Text style={{ color: colors.onPrimary, fontFamily }}>{indeterminate ? '−' : '✓'}</Text>}
        </View>
        <Content>{label}</Content>
      </Pressable>
      {description != null && <Content style={{ color: colors.secondaryText }}>{description}</Content>}
    </View>
  )
}
