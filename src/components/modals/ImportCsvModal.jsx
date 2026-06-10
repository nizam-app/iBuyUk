import { Flex, Text, Box } from '@chakra-ui/react'
import { ModalWrapper } from './ModalWrapper'
import { Button } from '../atoms/Button'
import { Icon } from '../atoms/Icon'

export function ImportCsvModal({ open, onOpenChange, onImport }) {
  return (
    <ModalWrapper open={open} onOpenChange={onOpenChange} title="Import CSV"
      footer={<Flex gap={3} justify="flex-end" w="full"><Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button><Button onClick={() => { onImport?.(); onOpenChange(false) }}>Import</Button></Flex>}
    >
      <Box border="2px dashed" borderColor="border" borderRadius="xl" p={8} textAlign="center" bg="surface.low">
        <Icon name="upload_file" size={40} color="var(--chakra-colors-muted)" />
        <Text mt={3} fontWeight="medium">Drag & drop your CSV file here</Text>
        <Text fontSize="sm" color="muted" mt={1}>or click to browse</Text>
        <Button variant="outline" size="sm" mt={4}>Choose File</Button>
      </Box>
    </ModalWrapper>
  )
}
