import { Flex } from '@chakra-ui/react'
import { ModalWrapper } from './ModalWrapper'
import { TextField } from '../molecules/FormField'
import { Button } from '../atoms/Button'

export function AddDeviceModal({ open, onOpenChange, onSave }) {
  return (
    <ModalWrapper
      open={open}
      onOpenChange={onOpenChange}
      title="Add Device"
      footer={
        <Flex gap={3} justify="flex-end" w="full">
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button onClick={() => { onSave?.(); onOpenChange(false) }}>Add Device</Button>
        </Flex>
      }
    >
      <Flex direction="column" gap={4}>
        <TextField label="Device Name" placeholder="e.g. iPhone 16 Pro" />
        <TextField label="Category" placeholder="iPhone" defaultValue="iPhone" />
        <TextField label="Storage Options" placeholder="128GB, 256GB, 512GB" />
      </Flex>
    </ModalWrapper>
  )
}
