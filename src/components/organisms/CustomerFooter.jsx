import { Box, Flex, Text, Link as ChakraLink, Grid, Separator } from '@chakra-ui/react'
import { Link } from 'react-router-dom'
import { Icon } from '../atoms/Icon'

const columns = [
  {
    title: 'Sell with iBack UK',
    links: [
      { label: 'Sell iPhone', href: '/quote/select-iphone' },
      { label: 'How It Works', href: '/how-it-works' },
      { label: 'Track My Order', href: '/track-order' },
      { label: 'Buyback Policy', href: '/buyback-policy' },
    ],
  },
  {
    title: 'Help & Support',
    links: [
      { label: 'FAQs', href: '/faq' },
      { label: 'Contact Us', href: '/faq' },
      { label: 'Shipping Info', href: '/buyback-policy' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Terms of Service', href: '/terms' },
      { label: 'Privacy Policy', href: '/privacy-policy' },
      { label: 'Cookie Policy', href: '/privacy-policy' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: '/buyback-policy' },
      { label: 'Admin Login', href: '/admin/login' },
    ],
  },
]

export function CustomerFooter() {
  return (
    <Box as="footer" bg="navy.700" color="white" mt="auto">
      <Box maxW="1200px" mx="auto" px={{ base: 5, md: 10 }} py={12}>
        <Grid templateColumns={{ base: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' }} gap={8} mb={10}>
          {columns.map((col) => (
            <Box key={col.title}>
              <Text fontWeight="bold" fontSize="sm" mb={4} color="white">
                {col.title}
              </Text>
              <Flex direction="column" gap={2}>
                {col.links.map((link) => (
                  <ChakraLink
                    key={link.href + link.label}
                    asChild
                    fontSize="sm"
                    color="rgba(255,255,255,0.75)"
                    _hover={{ color: 'white', textDecoration: 'underline' }}
                  >
                    <Link to={link.href}>{link.label}</Link>
                  </ChakraLink>
                ))}
              </Flex>
            </Box>
          ))}
        </Grid>

        <Separator borderColor="rgba(255,255,255,0.15)" mb={8} />

        <Flex direction={{ base: 'column', md: 'row' }} justify="space-between" align="center" gap={6}>
          <Flex align="center" gap={3}>
            <Text fontWeight="bold" fontSize="xl" color="primary">
              iBack UK
            </Text>
            <Flex align="center" gap={1} bg="rgba(255,255,255,0.1)" px={3} py={1} borderRadius="md">
              <Icon name="star" size={16} color="#00b67a" filled />
              <Text fontSize="xs" color="rgba(255,255,255,0.85)">
                Trustpilot Excellent
              </Text>
            </Flex>
          </Flex>
          <Flex gap={4}>
            {['facebook', 'camera_alt', 'play_circle'].map((icon) => (
              <Flex
                key={icon}
                w={9}
                h={9}
                borderRadius="full"
                bg="rgba(255,255,255,0.1)"
                align="center"
                justify="center"
                cursor="pointer"
                _hover={{ bg: 'primary' }}
              >
                <Icon name={icon} size={18} color="white" />
              </Flex>
            ))}
          </Flex>
        </Flex>

        <Text mt={8} textAlign="center" fontSize="xs" color="rgba(255,255,255,0.5)">
          © {new Date().getFullYear()} iBack UK Limited. All rights reserved.
        </Text>
      </Box>
    </Box>
  )
}
