import { Flex, Box, Link as ChakraLink } from '@chakra-ui/react'
import { Link, useNavigate } from 'react-router-dom'
import { Logo } from '../atoms/Logo'
import { Button } from '../atoms/Button'

const navLinks = [
  { label: 'Sell iPhones', href: '/quote/select-iphone' },
  { label: 'How It Works', href: '/how-it-works' },
  { label: 'Help & FAQs', href: '/faq' },
]

export function CustomerHeader() {
  const navigate = useNavigate()

  return (
    <Box as="nav" position="sticky" top={0} w="full" bg="white" borderBottom="1px solid" borderColor="border" zIndex={50}>
      <Flex justify="space-between" align="center" px={{ base: 4, md: 8 }} py={3} maxW="1200px" mx="auto">
        <Logo />
        <Flex display={{ base: 'none', md: 'flex' }} align="center" gap={8}>
          {navLinks.map((link) => (
            <ChakraLink
              key={link.href}
              asChild
              fontSize="sm"
              fontWeight="medium"
              color="secondary"
              _hover={{ color: 'primary', textDecoration: 'none' }}
            >
              <Link to={link.href}>{link.label}</Link>
            </ChakraLink>
          ))}
        </Flex>
        <Button size="sm" onClick={() => navigate('/track-order')}>
          Track My Order
        </Button>
      </Flex>
    </Box>
  )
}
