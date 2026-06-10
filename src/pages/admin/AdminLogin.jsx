import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Box, Flex, Text, Input, Link as ChakraLink } from '@chakra-ui/react'
import { Icon } from '../../components/atoms/Icon'
import { Button } from '../../components/atoms/Button'

export function AdminLogin() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const handleLogin = (e) => {
    e.preventDefault()
    sessionStorage.setItem('adminAuth', 'true')
    navigate('/admin/dashboard')
  }

  return (
    <Flex minH="100vh" bg="#f2f3ff" align="center" justify="center" px={{ base: 5, md: 10 }}>
      <Box
        w="full"
        maxW="md"
        bg="white"
        borderRadius="24px"
        boxShadow="0 4px 20px rgba(15, 23, 42, 0.05)"
        p={8}
        position="relative"
        overflow="hidden"
      >
        <Box position="absolute" top={0} left={0} w="full" h="8px" bg="primary" />

        <Flex direction="column" align="center" textAlign="center" mb={8} mt={2}>
          <Flex w={16} h={16} bg="#eaedff" borderRadius="lg" align="center" justify="center" mb={3}>
            <Icon name="shield_lock" size={32} color="var(--chakra-colors-primary)" filled />
          </Flex>
          <Text fontSize="2xl" fontWeight="bold" color="primary">
            iBack Admin
          </Text>
          <Text fontSize="sm" color="muted" mt={1}>
            Admin Console Access
          </Text>
        </Flex>

        <form onSubmit={handleLogin}>
          <Flex direction="column" gap={4}>
            <Box>
              <Text fontSize="sm" fontWeight="semibold" mb={2}>
                Email Address
              </Text>
              <Flex position="relative" align="center">
                <Box position="absolute" left={3} zIndex={1}>
                  <Icon name="mail" size={20} color="var(--chakra-colors-muted)" />
                </Box>
                <Input
                  type="email"
                  required
                  pl={10}
                  placeholder="admin@iback.co.uk"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  bg="#faf8ff"
                  borderColor="border"
                  borderRadius="lg"
                  py={3}
                  _focus={{ borderColor: 'primary', boxShadow: '0 0 0 1px var(--chakra-colors-primary)' }}
                />
              </Flex>
            </Box>

            <Box>
              <Flex justify="space-between" align="center" mb={2}>
                <Text fontSize="sm" fontWeight="semibold">
                  Password
                </Text>
                <ChakraLink fontSize="xs" color="primary" _hover={{ textDecoration: 'underline' }}>
                  Forgot password?
                </ChakraLink>
              </Flex>
              <Flex position="relative" align="center">
                <Box position="absolute" left={3} zIndex={1}>
                  <Icon name="lock" size={20} color="var(--chakra-colors-muted)" />
                </Box>
                <Input
                  type={showPassword ? 'text' : 'password'}
                  required
                  pl={10}
                  pr={10}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  bg="#faf8ff"
                  borderColor="border"
                  borderRadius="lg"
                  py={3}
                  _focus={{ borderColor: 'primary', boxShadow: '0 0 0 1px var(--chakra-colors-primary)' }}
                />
                <Box
                  as="button"
                  type="button"
                  position="absolute"
                  right={3}
                  onClick={() => setShowPassword(!showPassword)}
                  cursor="pointer"
                >
                  <Icon name={showPassword ? 'visibility' : 'visibility_off'} size={20} color="var(--chakra-colors-muted)" />
                </Box>
              </Flex>
            </Box>

            <Button type="submit" w="full" py={6} mt={2}>
              Log In to Console
              <Icon name="login" size={20} color="white" />
            </Button>
          </Flex>
        </form>

        <Flex align="start" gap={2} mt={6} pt={4} borderTop="1px solid" borderColor="#e2e7ff">
          <Icon name="enhanced_encryption" size={16} color="var(--chakra-colors-muted)" />
          <Text fontSize="xs" color="muted" lineHeight="tall">
            Secure 256-bit encrypted connection. Unauthorized access attempts are logged and monitored.
          </Text>
        </Flex>

        <Text textAlign="center" mt={6} fontSize="sm">
          <ChakraLink asChild color="muted" _hover={{ color: 'primary' }}>
            <Link to="/">← Back to iBack UK</Link>
          </ChakraLink>
        </Text>
      </Box>
    </Flex>
  )
}
