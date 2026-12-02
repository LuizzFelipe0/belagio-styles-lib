import { Dialog, type DialogProps } from '../Dialog'

export interface DrawerProps extends Omit<DialogProps, 'styles' | 'scrollable' | 'maxHeight'> {
  placement?: 'left' | 'right'
  scrollable?: boolean
  styles?: DialogProps['styles']
}

export function Drawer({ placement = 'right', size = 'md', closeOnBackdropClick = true, scrollable = true, styles, ...props }: DrawerProps) {
  return <Dialog {...props} size={size} closeOnBackdropClick={closeOnBackdropClick} scrollable={scrollable}
    styles={{
      ...styles,
      backdrop: { ...styles?.backdrop, display: 'flex', justifyContent: placement === 'right' ? 'flex-end' : 'flex-start', alignItems: 'stretch', padding: 0 },
      container: { ...styles?.container, height: '100vh', maxHeight: '100vh', borderRadius: 0 },
    }} />
}
