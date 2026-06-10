import { Flex, Text, Box } from '@chakra-ui/react'
import { Icon } from '../atoms/Icon'
import { QUOTE_VALIDITY, PAYMENT_TEXT } from '../../data/mockData'

const badges = [
  { icon: 'price_check', label: 'FREE Instant Valuation' },
  { icon: 'verified', label: QUOTE_VALIDITY },
  { icon: 'payments', label: PAYMENT_TEXT },
  { icon: 'local_shipping', label: 'Send Your Items For FREE' },
]

export function TrustBadgeStrip() {
  return (
    <Flex
      flexWrap="wrap"
      justify={{ base: 'center', md: 'space-around' }}
      gap={{ base: 4, md: 6 }}
      py={6}
      px={{ base: 4, md: 8 }}
      bg="white"
      borderY="1px solid"
      borderColor="border"
    >
      {badges.map((b) => (
        <Flex key={b.label} align="center" gap={2} minW={{ md: '200px' }}>
          <Flex w={10} h={10} bg="brand.50" borderRadius="full" align="center" justify="center" flexShrink={0}>
            <Icon name={b.icon} size={20} color="var(--chakra-colors-primary)" />
          </Flex>
          <Text fontSize="sm" fontWeight="semibold" color="secondary" lineHeight="short">
            {b.label}
          </Text>
        </Flex>
      ))}
    </Flex>
  )
}
