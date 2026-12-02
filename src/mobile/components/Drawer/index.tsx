import { Dialog, type DialogProps } from '../Dialog'

export interface DrawerProps extends Omit<DialogProps, 'placement'> {
  placement?: 'left' | 'right'
}

export function Drawer({ placement = 'right', closeOnBackdropClick = true, ...props }: DrawerProps) {
  return <Dialog {...props} placement={placement} closeOnBackdropClick={closeOnBackdropClick} />
}
