import { Box, Text } from '@chakra-ui/react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../../components/atoms/Button'
import { Icon } from '../../components/atoms/Icon'

export function SessionExpired() {
  const navigate = useNavigate()
  return (
    <Box minH="100vh" display="flex" alignItems="center" justifyContent="center" bg="bg" px={5}>
      <Box textAlign="center" maxW="400px">
        <Icon name="timer_off" size={64} color="var(--chakra-colors-muted)" />
        <Text fontSize="2xl" fontWeight="bold" mt={4} mb={2}>Session Expired</Text>
        <Text color="muted" mb={6}>Your session has expired. Please log in again to continue.</Text>
        <Button onClick={() => navigate('/admin/login')}>Log In Again</Button>
      </Box>
    </Box>
  )
}
