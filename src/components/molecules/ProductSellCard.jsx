import { Box, Flex, Text, Image } from '@chakra-ui/react'
import { Button } from '../atoms/Button'

export function ProductSellCard({ name, image, onSell }) {
  return (
    <Flex
      direction="column"
      align="center"
      bg="white"
      border="1px solid"
      borderColor="border"
      borderRadius="md"
      p={4}
      textAlign="center"
      transition="all 0.2s"
      _hover={{ boxShadow: 'md', borderColor: 'primary' }}
    >
      <Box bg="surface.low" borderRadius="md" w="full" py={4} mb={3}>
        <Image src={image} alt={name} h="120px" mx="auto" objectFit="contain" />
      </Box>
      <Text fontWeight="semibold" fontSize="sm" color="fg" mb={3}>
        {name}
      </Text>
      <Button size="sm" w="full" onClick={onSell}>
        Start Selling
      </Button>
    </Flex>
  )
}
