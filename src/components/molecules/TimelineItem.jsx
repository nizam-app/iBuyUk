import { Flex, Text, Box } from '@chakra-ui/react'
import { Icon } from '../atoms/Icon'

export function TimelineItem({ label, icon, active, complete, isLast }) {
  return (
    <Flex gap={4} position="relative" pb={isLast ? 0 : 6}>
      {!isLast && (
        <Box position="absolute" left="15px" top="32px" bottom={0} w="2px" bg={complete ? 'secondary' : 'gray.200'} />
      )}
      <Flex
        w={8}
        h={8}
        borderRadius="full"
        bg={complete ? 'secondary' : active ? 'primary' : 'gray.200'}
        color={complete || active ? 'white' : 'muted'}
        align="center"
        justify="center"
        flexShrink={0}
        zIndex={1}
      >
        <Icon name={complete ? 'check' : icon} size={16} color={complete || active ? 'white' : undefined} />
      </Flex>
      <Box pt={1}>
        <Text fontWeight={active ? 'semibold' : 'medium'} fontSize="sm" color={active ? 'primary' : complete ? 'fg' : 'muted'}>
          {label}
        </Text>
        {active && (
          <Text fontSize="xs" color="muted" mt={0.5}>
            In progress
          </Text>
        )}
        {complete && !active && (
          <Text fontSize="xs" color="muted" mt={0.5}>
            Completed
          </Text>
        )}
      </Box>
    </Flex>
  )
}
