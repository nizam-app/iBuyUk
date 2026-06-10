import { Flex, Text, Image, Box } from '@chakra-ui/react'
import { Card } from '../atoms/Card'
import { Icon } from '../atoms/Icon'

export function SelectionCard({ title, description, image, selected, onClick, icon, badge }) {
  return (
    <Card
      hover
      cursor="pointer"
      onClick={onClick}
      borderColor={selected ? 'primary' : 'border'}
      borderWidth={selected ? '2px' : '1px'}
      bg={selected ? 'brand.50' : 'white'}
      position="relative"
    >
      {selected && (
        <Flex position="absolute" top={3} right={3} w={6} h={6} bg="primary" borderRadius="full" align="center" justify="center">
          <Icon name="check" size={16} color="white" />
        </Flex>
      )}
      {badge && (
        <Box position="absolute" top={3} left={3}>
          {badge}
        </Box>
      )}
      <Flex direction="column" align="center" textAlign="center" gap={3}>
        {image && (
          <Box bg="surface.low" borderRadius="md" p={3}>
            <Image src={image} alt={title} w="80px" h="80px" objectFit="contain" />
          </Box>
        )}
        {icon && !image && (
          <Flex w={16} h={16} bg="surface.low" borderRadius="xl" align="center" justify="center">
            <Icon name={icon} size={32} color="var(--chakra-colors-primary)" />
          </Flex>
        )}
        <Box>
          <Text fontWeight="semibold" fontSize="md" color="fg">
            {title}
          </Text>
          {description && (
            <Text fontSize="sm" color="muted" mt={1}>
              {description}
            </Text>
          )}
        </Box>
      </Flex>
    </Card>
  )
}
