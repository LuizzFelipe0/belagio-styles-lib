import React from 'react'
import { stepperStyles } from './styles'

export interface StepperStep {
  label: React.ReactNode
  description?: React.ReactNode
  disabled?: boolean
  completed?: boolean
}

export interface StepperProps {
  steps: StepperStep[]
  activeStep: number
  label?: string
  className?: string
  disabled?: boolean
  onStepChange?: (index: number) => void
}

export function Stepper({ steps, activeStep, label = 'Progress', className, disabled = false, onStepChange }: StepperProps) {
  return (
    <nav aria-label={label} className={className}>
      <ol style={stepperStyles.list}>
        {steps.map((step, index) => {
          const current = index === activeStep
          const complete = step.completed ?? index < activeStep
          const content = <>
            <span aria-hidden="true" style={stepperStyles.marker(current || complete)}>{complete ? '✓' : index + 1}</span>
            <span style={stepperStyles.content}>
              <span>{step.label}</span>
              {step.description && <small>{step.description}</small>}
            </span>
          </>
          return (
            <li key={index} aria-current={!onStepChange && current ? 'step' : undefined} style={stepperStyles.step(current || complete)}>
              {onStepChange ? <button type="button" aria-current={current ? 'step' : undefined} disabled={disabled || step.disabled}
                onClick={() => onStepChange(index)} style={{ display: 'grid', justifyItems: 'center', gap: '0.8rem', border: 0, background: 'transparent', color: 'inherit', cursor: disabled || step.disabled ? 'not-allowed' : 'pointer' }}>
                {content}
              </button> : content}
              {index < steps.length - 1 && <span aria-hidden="true" className="belagio-stepper__connector" style={stepperStyles.connector(complete)} />}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
