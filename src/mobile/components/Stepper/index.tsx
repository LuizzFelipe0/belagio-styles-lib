import type { ReactNode } from 'react'
import { Pressable, View, type ViewProps } from 'react-native'
import { Content } from '../../internal/Content'
import { styles } from '../../internal/styles'
import { useMobileTheme } from '../../theme'

export interface StepperStep {
  label: ReactNode
  description?: ReactNode
  disabled?: boolean
  completed?: boolean
}
export interface StepperProps extends ViewProps {
  steps: StepperStep[]
  activeStep: number
  label?: string
  disabled?: boolean
  onStepChange?: (index: number) => void
}
export function Stepper({ steps, activeStep, label = 'Progress', disabled = false, onStepChange, style, ...props }: StepperProps) {
  const { colors } = useMobileTheme()
  return (
    <View {...props} accessibilityLabel={label} style={[styles.stack, style]}>
      {steps.map((step, index) => {
        const complete = step.completed ?? index < activeStep
        const content = <>
          <Content style={{ color: index <= activeStep ? colors.primary : colors.secondaryText }}>
            {complete ? '✓' : String(index + 1)}
          </Content>
          <View style={styles.grow}>
            <Content>{step.label}</Content>
            <Content>{step.description}</Content>
          </View>
        </>
        return onStepChange ? <Pressable key={index} style={[styles.row, { minHeight: 44 }]} accessibilityRole="button"
          accessibilityState={{ selected: index === activeStep, disabled: disabled || Boolean(step.disabled) }}
          disabled={disabled || step.disabled} onPress={() => onStepChange(index)}>{content}</Pressable>
          : <View key={index} style={styles.row} accessibilityState={{ selected: index === activeStep }}>{content}</View>
      })}
    </View>
  )
}
