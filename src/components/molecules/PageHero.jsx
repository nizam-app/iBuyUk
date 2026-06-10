import { Box, Text } from '@chakra-ui/react'

export function PageHero({ title, subtitle }) {
  return (
    <Box bg="secondary" color="white" py={{ base: 10, md: 12 }} px={{ base: 4, md: 8 }} textAlign="center">
      <Text as="h1" fontSize={{ base: '2xl', md: '3xl' }} fontWeight="bold" mb={subtitle ? 3 : 0}>
        {title}
      </Text>
      {subtitle && (
        <Text fontSize="md" maxW="xl" mx="auto" opacity={0.9}>
          {subtitle}
        </Text>
      )}
    </Box>
  )
}
