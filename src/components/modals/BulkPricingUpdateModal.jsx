import { Flex, Text } from '@chakra-ui/react'
import { ModalWrapper } from './ModalWrapper'
import { TextField } from '../molecules/FormField'
import { Button } from '../atoms/Button'

export function BulkPricingUpdateModal({ open, onOpenChange, onSave }) {
  return (
    <ModalWrapper open={open} onOpenChange={onOpenChange} title="Bulk Pricing Update" size="lg"
      footer={<Flex gap={3} justify="flex-end" w="full"><Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button><Button onClick={() => { onSave?.(); onOpenChange(false) }}>Apply Update</Button></Flex>}
    >
      <Flex direction="column" gap={4}>
        <Text color="muted" fontSize="sm">Apply a percentage adjustment to all active pricing rules.</Text>
        <TextField label="Adjustment (%)" type="number" placeholder="e.g. -5 or +10" />
        <TextField label="Apply to Condition" placeholder="All conditions" />
      </Flex>
    </ModalWrapper>
  )
}
