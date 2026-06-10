import { Flex } from '@chakra-ui/react'
import { Input } from '../atoms/Input'
import { Button } from '../atoms/Button'

export function SellSearchField({ placeholder = 'Enter your item e.g. iPhone 16', value, onChange, onFind, onKeyDown, size = 'md', ...props }) {
  const isLarge = size === 'lg'

  return (
    <Flex
      direction={{ base: 'column', sm: 'row' }}
      gap={2}
      bg="white"
      border="2px solid"
      borderColor="border"
      borderRadius="md"
      p={isLarge ? 2 : 1}
      _focusWithin={{ borderColor: 'primary' }}
      {...props}
    >
      <Input
        flex={1}
        border="none"
        boxShadow="none"
        bg="transparent"
        py={isLarge ? 5 : 3}
        px={4}
        fontSize={isLarge ? 'md' : 'sm'}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onKeyDown={onKeyDown}
        _focus={{ border: 'none', boxShadow: 'none' }}
      />
      <Button
        size={isLarge ? 'lg' : 'md'}
        px={isLarge ? 10 : 8}
        borderRadius="md"
        onClick={onFind}
        flexShrink={0}
      >
        Find
      </Button>
    </Flex>
  )
}
