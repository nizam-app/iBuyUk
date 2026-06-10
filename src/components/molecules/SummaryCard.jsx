import { Flex, Text, Separator, Box } from '@chakra-ui/react'
import { Card } from '../atoms/Card'
import { QUOTE_VALIDITY, PAYMENT_TEXT } from '../../data/mockData'

export function SummaryCard({ items, total, title = 'Quote Summary', showValidity = true }) {
  return (
    <Card bg="surface.low" borderColor="brand.100">
      <Text fontWeight="bold" fontSize="lg" mb={4}>
        {title}
      </Text>
      <Flex direction="column" gap={3}>
        {items.map((item) => (
          <Flex key={item.label} justify="space-between">
            <Text fontSize="sm" color="muted">
              {item.label}
            </Text>
            <Text fontSize="sm" fontWeight="medium">
              {item.value}
            </Text>
          </Flex>
        ))}
      </Flex>
      {total !== undefined && (
        <>
          <Separator my={4} />
          <Flex justify="space-between" align="center">
            <Text fontWeight="bold">Total Offer</Text>
            <Text fontSize="2xl" fontWeight="bold" color="primary">
              £{total}
            </Text>
          </Flex>
        </>
      )}
      {showValidity && (
        <Box mt={4} p={3} bg="brand.50" borderRadius="lg">
          <Text fontSize="xs" color="muted">
            {QUOTE_VALIDITY}
          </Text>
          <Text fontSize="xs" color="muted" mt={1}>
            {PAYMENT_TEXT}
          </Text>
        </Box>
      )}
    </Card>
  )
}
