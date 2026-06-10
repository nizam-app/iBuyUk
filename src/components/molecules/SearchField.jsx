import { Flex } from '@chakra-ui/react'
import { Input } from '../atoms/Input'
import { Icon } from '../atoms/Icon'

export function SearchField({ placeholder = 'Search...', value, onChange, ...props }) {
  return (
    <Flex position="relative" align="center" {...props}>
      <Icon name="search" size={20} color="var(--chakra-colors-muted)" position="absolute" left={3} zIndex={1} />
      <Input pl={10} placeholder={placeholder} value={value} onChange={onChange} w="full" />
    </Flex>
  )
}
