import { Box, Text } from '@chakra-ui/react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../../components/atoms/Button'
import { Icon } from '../../components/atoms/Icon'

export function AccessRestricted() {
  const navigate = useNavigate()
  return (
    <Box minH="100vh" display="flex" alignItems="center" justifyContent="center" bg="bg" px={5}>
      <Box textAlign="center" maxW="400px">
        <Icon name="block" size={64} color="var(--chakra-colors-red-500)" />
        <Text fontSize="2xl" fontWeight="bold" mt={4} mb={2}>Access Restricted</Text>
        <Text color="muted" mb={6}>You don't have permission to access this page. Contact your administrator if you believe this is an error.</Text>
        <Button variant="outline" onClick={() => navigate('/admin/dashboard')}>Go to Dashboard</Button>
      </Box>
    </Box>
  )
}
