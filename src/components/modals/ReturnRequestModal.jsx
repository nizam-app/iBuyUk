import { Text, Flex } from '@chakra-ui/react'
import { ModalWrapper } from './ModalWrapper'
import { Button } from '../atoms/Button'

export function ReturnRequestModal({ open, onOpenChange, onConfirm }) {
  return (
    <ModalWrapper open={open} onOpenChange={onOpenChange} title="Request Free Return"
      footer={<Flex gap={3} justify="flex-end" w="full"><Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button><Button variant="danger" onClick={() => { onConfirm?.(); onOpenChange(false) }}>Confirm Return</Button></Flex>}
    >
      <Text color="muted">Are you sure you want to request a free return? Your device will be shipped back to you at no cost. The revised offer will be declined.</Text>
    </ModalWrapper>
  )
}
