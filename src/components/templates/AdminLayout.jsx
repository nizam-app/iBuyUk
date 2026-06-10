import { Box, Flex } from '@chakra-ui/react'
import { Navigate } from 'react-router-dom'
import { AdminSidebar } from '../organisms/AdminSidebar'
import { AdminHeader } from '../organisms/AdminHeader'

export function AdminLayout({ children, title, subtitle }) {
  const isAuthenticated = sessionStorage.getItem('adminAuth') === 'true'

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />
  }

  return (
    <Flex minH="100vh" bg="bg">
      <AdminSidebar />
      <Box flex={1} ml={{ base: 0, md: '256px' }}>
        <AdminHeader title={title} subtitle={subtitle} />
        <Box p={{ base: 4, md: 8 }}>{children}</Box>
      </Box>
    </Flex>
  )
}
