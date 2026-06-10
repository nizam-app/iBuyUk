import { Box } from '@chakra-ui/react'

export function Card({ children, hover = false, p = 6, ...props }) {
  return (
    <Box
      bg="white"
      borderRadius="md"
      border="1px solid"
      borderColor="border"
      p={p}
      boxShadow="sm"
      transition="all 0.2s"
      _hover={hover ? { transform: 'translateY(-2px)', boxShadow: 'lg' } : undefined}
      {...props}
    >
      {children}
    </Box>
  )
}
