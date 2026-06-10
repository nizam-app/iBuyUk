import { Flex, Text, Box } from '@chakra-ui/react'
import { Icon } from '../atoms/Icon'

export function ProgressStep({ steps, currentStep }) {
  return (
    <Flex align="center" justify="center" gap={{ base: 1, md: 2 }} flexWrap="wrap" py={4}>
      {steps.map((step, i) => {
        const isActive = i === currentStep
        const isComplete = i < currentStep
        return (
          <Flex key={step} align="center" gap={2}>
            <Flex
              w={8}
              h={8}
              borderRadius="full"
              bg={isComplete ? 'secondary' : isActive ? 'primary' : 'gray.200'}
              color={isComplete || isActive ? 'white' : 'muted'}
              align="center"
              justify="center"
              fontSize="sm"
              fontWeight="bold"
            >
              {isComplete ? <Icon name="check" size={16} color="white" /> : i + 1}
            </Flex>
            <Text
              fontSize={{ base: 'xs', md: 'sm' }}
              fontWeight={isActive ? 'semibold' : 'normal'}
              color={isActive ? 'primary' : isComplete ? 'fg' : 'muted'}
              display={{ base: isActive ? 'block' : 'none', sm: 'block' }}
            >
              {step}
            </Text>
            {i < steps.length - 1 && (
              <Box w={{ base: 4, md: 8 }} h="2px" bg={isComplete ? 'secondary' : 'gray.200'} mx={1} />
            )}
          </Flex>
        )
      })}
    </Flex>
  )
}
