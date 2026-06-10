import { Box, Text, Flex } from '@chakra-ui/react'
import { ModalWrapper } from './ModalWrapper'
import { Button } from '../atoms/Button'

export function EmailPreviewModal({ open, onOpenChange, template }) {
  return (
    <ModalWrapper open={open} onOpenChange={onOpenChange} title="Email Preview" size="lg"
      footer={<Flex gap={3} justify="flex-end" w="full"><Button onClick={() => onOpenChange(false)}>Close</Button></Flex>}
    >
      <Box bg="surface.low" borderRadius="lg" p={4} mb={4}>
        <Text fontSize="sm" color="muted">Subject</Text>
        <Text fontWeight="medium">{template?.subject || 'Your iBack UK order is confirmed'}</Text>
      </Box>
      <Box border="1px solid" borderColor="border" borderRadius="lg" p={6} bg="white">
        <Text fontWeight="bold" color="primary" mb={4}>iBack UK</Text>
        <Text fontSize="sm" color="muted" mb={4}>Dear Customer,</Text>
        <Text fontSize="sm" mb={4}>Thank you for choosing iBack UK. {template?.trigger ? `This email is triggered when: ${template.trigger}.` : ''}</Text>
        <Text fontSize="sm" color="muted">Best regards,<br />The iBack UK Team</Text>
      </Box>
    </ModalWrapper>
  )
}
