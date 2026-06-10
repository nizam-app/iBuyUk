import { Input as ChakraInput } from '@chakra-ui/react'

export function Input({ ...props }) {
  return (
    <ChakraInput
      bg="white"
      borderColor="border"
      borderRadius="md"
      px={4}
      py={2.5}
      fontSize="sm"
      _focus={{ borderColor: 'primary', boxShadow: '0 0 0 1px var(--chakra-colors-primary)' }}
      _placeholder={{ color: 'muted' }}
      {...props}
    />
  )
}
