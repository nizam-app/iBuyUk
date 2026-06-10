import { Flex } from '@chakra-ui/react'
import { ModalWrapper } from './ModalWrapper'
import { TextField } from '../molecules/FormField'
import { Button } from '../atoms/Button'

export function EditPricingRuleModal({ open, onOpenChange, rule, onSave }) {
  return (
    <ModalWrapper open={open} onOpenChange={onOpenChange} title="Edit Pricing Rule" size="lg"
      footer={<Flex gap={3} justify="flex-end" w="full"><Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button><Button onClick={() => { onSave?.(); onOpenChange(false) }}>Save Changes</Button></Flex>}
    >
      <Flex direction="column" gap={4}>
        <TextField label="Model" defaultValue={rule?.model} />
        <TextField label="Storage" defaultValue={rule?.storage} />
        <Flex gap={4}><TextField label="Excellent (£)" type="number" defaultValue={rule?.excellent} /><TextField label="Fair (£)" type="number" defaultValue={rule?.fair} /><TextField label="Poor (£)" type="number" defaultValue={rule?.poor} /></Flex>
      </Flex>
    </ModalWrapper>
  )
}
