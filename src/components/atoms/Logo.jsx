import { Flex, Text } from '@chakra-ui/react'
import { Link } from 'react-router-dom'

export function Logo({ variant = 'customer', to = '/', showText = true }) {
  const brandName = variant === 'admin' ? 'iBack Admin' : 'iBack UK'
  const subtitle = variant === 'admin' ? 'Tech Trade-in HQ' : null

  return (
    <Link to={to}>
      <Flex align="center" gap={2}>
        <Flex
          w={variant === 'admin' ? 10 : 9}
          h={variant === 'admin' ? 10 : 9}
          bg="primary"
          borderRadius="md"
          align="center"
          justify="center"
          flexShrink={0}
        >
          <Text color="white" fontSize="md" className="material-symbols-outlined">
            {variant === 'admin' ? 'recycling' : 'sell'}
          </Text>
        </Flex>
        {showText && (
          <Flex direction="column">
            <Text fontWeight="bold" fontSize={variant === 'admin' ? 'md' : 'xl'} color={variant === 'admin' ? 'primary' : 'secondary'} lineHeight="1.1">
              {brandName}
            </Text>
            {subtitle && (
              <Text fontSize="xs" color="muted">
                {subtitle}
              </Text>
            )}
          </Flex>
        )}
      </Flex>
    </Link>
  )
}
