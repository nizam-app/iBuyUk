import { Box } from '@chakra-ui/react'

export function Icon({ name, size = 24, filled = false, color, ...props }) {
  return (
    <Box
      as="span"
      className="material-symbols-outlined"
      fontSize={`${size}px`}
      lineHeight={1}
      color={color}
      style={{ fontVariationSettings: filled ? `'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24` : undefined }}
      {...props}
    >
      {name}
    </Box>
  )
}
