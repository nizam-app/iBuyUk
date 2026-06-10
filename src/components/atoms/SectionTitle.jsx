import { Box, Heading, Text } from '@chakra-ui/react'

export function SectionTitle({ title, subtitle, align = 'left', ...props }) {
  return (
    <Box textAlign={align} mb={8} {...props}>
      <Heading as="h2" fontSize={{ base: '2xl', md: '3xl' }} fontWeight="bold" color="secondary" mb={subtitle ? 2 : 0}>
        {title}
      </Heading>
      {subtitle && (
        <Text color="muted" fontSize={{ base: 'md', md: 'lg' }} maxW={align === 'center' ? '2xl' : 'xl'} mx={align === 'center' ? 'auto' : 0}>
          {subtitle}
        </Text>
      )}
    </Box>
  )
}
