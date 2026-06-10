import { Flex } from '@chakra-ui/react'
import { CustomerHeader } from '../organisms/CustomerHeader'
import { CustomerFooter } from '../organisms/CustomerFooter'

export function CustomerLayout({ children }) {
  return (
    <Flex direction="column" minH="100vh" bg="bg">
      <CustomerHeader />
      <Flex as="main" flex={1} direction="column">
        {children}
      </Flex>
      <CustomerFooter />
    </Flex>
  )
}
