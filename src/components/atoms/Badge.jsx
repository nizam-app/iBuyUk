import { Badge as ChakraBadge } from '@chakra-ui/react'

const colorMap = {
  success: { bg: 'green.50', color: 'green.700' },
  warning: { bg: 'orange.50', color: 'orange.700' },
  error: { bg: 'red.50', color: 'red.700' },
  info: { bg: 'brand.50', color: 'brand.700' },
  neutral: { bg: 'gray.100', color: 'gray.700' },
  primary: { bg: 'brand.50', color: 'primary' },
}

export function Badge({ variant = 'neutral', children, ...props }) {
  const styles = colorMap[variant] || colorMap.neutral
  return (
    <ChakraBadge px={2.5} py={1} borderRadius="full" fontSize="xs" fontWeight="semibold" {...styles} {...props}>
      {children}
    </ChakraBadge>
  )
}
