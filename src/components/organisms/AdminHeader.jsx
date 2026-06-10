import { Flex, Text, Box, Avatar } from '@chakra-ui/react'
import { SearchField } from '../molecules/SearchField'
import { Icon } from '../atoms/Icon'

export function AdminHeader({ title, subtitle }) {
  return (
    <Flex
      justify="space-between"
      align="center"
      px={{ base: 4, md: 8 }}
      py={4}
      bg="white"
      borderBottom="1px solid"
      borderColor="border"
      position="sticky"
      top={0}
      zIndex={40}
    >
      <Box>
        <Text fontSize="xl" fontWeight="bold" color="fg">
          {title}
        </Text>
        {subtitle && (
          <Text fontSize="sm" color="muted">
            {subtitle}
          </Text>
        )}
      </Box>
      <Flex align="center" gap={4}>
        <Box display={{ base: 'none', lg: 'block' }} w="240px">
          <SearchField placeholder="Search..." />
        </Box>
        <Flex
          w={10}
          h={10}
          borderRadius="full"
          bg="surface.low"
          align="center"
          justify="center"
          cursor="pointer"
          _hover={{ bg: 'surface.container' }}
        >
          <Icon name="notifications" />
        </Flex>
        <Flex align="center" gap={2}>
          <Avatar.Root size="sm">
            <Avatar.Fallback name="Admin User" />
          </Avatar.Root>
          <Box display={{ base: 'none', md: 'block' }}>
            <Text fontSize="sm" fontWeight="medium">
              Admin User
            </Text>
            <Text fontSize="xs" color="muted">
              Super Admin
            </Text>
          </Box>
        </Flex>
      </Flex>
    </Flex>
  )
}
