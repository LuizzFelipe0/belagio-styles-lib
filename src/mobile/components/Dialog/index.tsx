import type { ReactNode } from 'react'
import { KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, StyleSheet, Text, View, type ViewStyle } from 'react-native'
import { Content } from '../../internal/Content'
import { useMobileTheme } from '../../theme'
import { styles } from './styles'

export interface DialogProps {
  id?: string
  open: boolean
  onClose: () => void
  title: ReactNode
  children: ReactNode
  description?: ReactNode
  closeLabel?: string
  closeButtonColor?: string
  size?: 'sm' | 'md' | 'lg'
  scrollable?: boolean
  footer?: ReactNode
  headerActions?: ReactNode
  showCloseButton?: boolean
  closeOnBackdropClick?: boolean
  closeOnEscape?: boolean
  style?: ViewStyle
  placement?: 'center' | 'left' | 'right'
}

export function Dialog({
  id, open, onClose, title, children, description, closeLabel = 'Close dialog',
  closeButtonColor, size = 'md', scrollable = true, footer, headerActions,
  showCloseButton = true, closeOnBackdropClick = false, closeOnEscape = true, style, placement = 'center',
}: DialogProps) {
  const { colors } = useMobileTheme()
  if (!open) return null
  const body = <Content>{children}</Content>
  return (
    <Modal transparent visible animationType="fade" onRequestClose={closeOnEscape ? onClose : () => undefined}>
      <View style={styles.backdrop}>
        <Pressable
          testID="dialog-backdrop"
          accessibilityLabel={closeOnBackdropClick ? closeLabel : undefined}
          onPress={closeOnBackdropClick ? onClose : undefined}
          style={StyleSheet.absoluteFill}
        />
        <KeyboardAvoidingView style={[styles.center, placement !== 'center' && { padding: 0, alignItems: placement === 'left' ? 'flex-start' : 'flex-end' }]} behavior={Platform.OS === 'ios' ? 'padding' : undefined} pointerEvents="box-none">
          <View nativeID={id} accessibilityViewIsModal onAccessibilityEscape={closeOnEscape ? onClose : undefined}
            style={[styles.panel, { backgroundColor: colors.surface, width: '100%', maxWidth: { sm: 320, md: 480, lg: 720 }[size] }, placement !== 'center' && { height: '100%', maxHeight: '100%' }, style]}>
            <View style={styles.header}>
              <Content accessibilityRole="header" style={styles.title}>{title}</Content>
              {headerActions}
              {showCloseButton && <Pressable accessibilityRole="button" accessibilityLabel={closeLabel} onPress={onClose} style={styles.close}>
                <Text style={{ color: closeButtonColor ?? colors.text, fontSize: 24 }}>×</Text>
              </Pressable>}
            </View>
            {description != null && <Content>{description}</Content>}
            {scrollable ? <ScrollView keyboardShouldPersistTaps="handled">{body}</ScrollView> : <View>{body}</View>}
            {footer != null && <View>{footer}</View>}
          </View>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  )
}
