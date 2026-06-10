import { Button as ChakraButton } from '@chakra-ui/react'

const variants = {
  primary: { bg: 'primary', color: 'primaryFg', _hover: { bg: 'brand.700' } },
  secondary: { bg: 'secondary', color: 'secondaryFg', _hover: { bg: 'navy.700' } },
  outline: { variant: 'outline', borderColor: 'border', color: 'fg', _hover: { bg: 'surface.low' } },
  ghost: { variant: 'ghost', color: 'muted', _hover: { bg: 'surface.low', color: 'secondary' } },
  danger: { bg: 'red.600', color: 'white', _hover: { bg: 'red.700' } },
}

export function Button({ variant = 'primary', size = 'md', children, ...props }) {
  const styles = variants[variant] || variants.primary
  const sizeProps =
    size === 'lg'
      ? { px: 8, py: 6, fontSize: 'md', borderRadius: 'md' }
      : size === 'sm'
        ? { px: 4, py: 2, fontSize: 'sm' }
        : { px: 6, py: 2.5, fontSize: 'sm' }

  return (
    <ChakraButton fontWeight="semibold" borderRadius="md" {...sizeProps} {...styles} {...props}>
      {children}
    </ChakraButton>
  )
}
