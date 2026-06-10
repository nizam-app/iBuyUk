import { Flex } from '@chakra-ui/react'
import { ModalWrapper } from './ModalWrapper'
import { TextField } from '../molecules/FormField'
import { Button } from '../atoms/Button'

export function AddPricingRuleModal({ open, onOpenChange, onSave }) {
  return (
    <ModalWrapper open={open} onOpenChange={onOpenChange} title="Add Pricing Rule" size="lg"
      footer={<Flex gap={3} justify="flex-end" w="full"><Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button><Button onClick={() => { onSave?.(); onOpenChange(false) }}>Add Rule</Button></Flex>}
    >
      <Flex direction="column" gap={4}>
        <TextField label="Model" placeholder="iPhone 16 Pro" />
        <TextField label="Storage" placeholder="256GB" />
        <Flex gap={4}><TextField label="Excellent (£)" type="number" /><TextField label="Fair (£)" type="number" /><TextField label="Poor (£)" type="number" /></Flex>
      </Flex>
    </ModalWrapper>
  )
}
