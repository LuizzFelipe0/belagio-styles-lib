import { createContext, useContext, useMemo, type ReactNode } from 'react'
import { colors } from '../shared/tokens/colors'

const defaultColors = {
  primary: colors.blue,
  secondary: colors.surface,
  error: colors.red,
  success: colors.green,
  warning: colors.orange,
  surface: colors.surface,
  border: colors.border,
  text: colors.textPrimary,
  secondaryText: colors.textSecondary,
  onColor: colors.textOnColor,
  onPrimary: colors.textOnColor,
  onSecondary: colors.textPrimary,
  onSuccess: colors.textPrimary,
  onError: colors.textOnColor,
  focusRing: colors.blue,
  background: '#ffffff',
  mutedSurface: '#f6f8fe',
  separator: colors.separator,
  tertiaryText: '#8994a7',
  disabledText: '#8e99ad',
  info: colors.blue,
  onInfo: colors.textOnColor,
  onWarning: colors.textPrimary,
  neutralSurface: '#f2f2f7',
  neutralText: '#3c3c43',
  primarySurface: '#edf2ff',
  primaryText: '#2147a1',
  successSurface: '#eaf8ef',
  successText: '#0b5b32',
  warningSurface: '#fff4dc',
  warningText: '#805200',
  errorSurface: '#fdecec',
  errorText: '#8c1c13',
  infoSurface: '#eef3ff',
  infoText: '#2147a1',
}

type ThemeColors = Record<keyof typeof defaultColors, string>
interface MobileTheme {
  colors: ThemeColors
  fontFamily?: string
}

const ThemeContext = createContext<MobileTheme>({ colors: defaultColors })
export const useMobileTheme = () => useContext(ThemeContext)

export interface MobileThemeProviderProps {
  colors?: Partial<ThemeColors>
  fontFamily?: string
  children: ReactNode
}

export function MobileThemeProvider({ colors, fontFamily, children }: MobileThemeProviderProps) {
  const parent = useMobileTheme()
  const theme = useMemo(() => ({
    colors: { ...parent.colors, ...colors },
    fontFamily: fontFamily ?? parent.fontFamily,
  }), [parent, colors, fontFamily])
  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>
}
