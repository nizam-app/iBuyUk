import { Flex } from '@chakra-ui/react'
import { ModalWrapper } from './ModalWrapper'
import { TextField } from '../molecules/FormField'
import { Button } from '../atoms/Button'

export function EditDeviceModal({ open, onOpenChange, device, onSave }) {
  return (
    <ModalWrapper
      open={open}
      onOpenChange={onOpenChange}
      title="Edit Device"
      footer={
        <Flex gap={3} justify="flex-end" w="full">
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button onClick={() => { onSave?.(); onOpenChange(false) }}>Save Changes</Button>
        </Flex>
      }
    >
      <Flex direction="column" gap={4}>
        <TextField label="Device Name" defaultValue={device?.name} />
        <TextField label="Category" defaultValue={device?.category} />
        <TextField label="Storage Options" defaultValue={device?.storage?.join(', ')} />
      </Flex>
    </ModalWrapper>
  )
}
