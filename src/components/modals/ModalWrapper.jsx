import { Dialog, Portal, CloseButton } from '@chakra-ui/react'

export function ModalWrapper({ open, onOpenChange, title, children, footer, size = 'md' }) {
  const maxW = size === 'lg' ? '600px' : size === 'xl' ? '800px' : '480px'

  return (
    <Dialog.Root open={open} onOpenChange={(e) => onOpenChange(e.open)} placement="center">
      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content maxW={maxW} borderRadius="xl" p={6}>
            <Dialog.Header pb={4}>
              <Dialog.Title fontSize="lg" fontWeight="bold">
                {title}
              </Dialog.Title>
              <Dialog.CloseTrigger asChild position="absolute" top={4} right={4}>
                <CloseButton size="sm" />
              </Dialog.CloseTrigger>
            </Dialog.Header>
            <Dialog.Body>{children}</Dialog.Body>
            {footer && <Dialog.Footer pt={4}>{footer}</Dialog.Footer>}
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  )
}
