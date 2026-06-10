import { Text, Flex } from '@chakra-ui/react'
import { ModalWrapper } from './ModalWrapper'
import { Button } from '../atoms/Button'

export function DeleteDeviceModal({ open, onOpenChange, device, onConfirm }) {
  return (
    <ModalWrapper
      open={open}
      onOpenChange={onOpenChange}
      title="Delete Device"
      footer={
        <Flex gap={3} justify="flex-end" w="full">
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button variant="danger" onClick={() => { onConfirm?.(); onOpenChange(false) }}>Delete</Button>
        </Flex>
      }
    >
      <Text color="muted">
        Are you sure you want to delete <strong>{device?.name}</strong>? This action cannot be undone.
      </Text>
    </ModalWrapper>
  )
}
