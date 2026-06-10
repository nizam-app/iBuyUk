import { Box, Flex, Text } from '@chakra-ui/react'
import { Icon } from '../atoms/Icon'

export function ReviewCard({ name, text, rating = 5 }) {
  return (
    <Box bg="white" border="1px solid" borderColor="border" borderRadius="md" p={5} minW={{ md: '280px' }} flexShrink={0}>
      <Flex gap={0.5} mb={2}>
        {Array.from({ length: rating }).map((_, i) => (
          <Icon key={i} name="star" size={16} color="#00b67a" filled />
        ))}
      </Flex>
      <Text fontSize="sm" color="muted" mb={3} lineHeight="tall">
        {text}
      </Text>
      <Text fontSize="sm" fontWeight="semibold" color="fg">
        {name}
      </Text>
    </Box>
  )
}
