import { Box, Flex, Text, Separator } from '@chakra-ui/react'
import { NavLink } from 'react-router-dom'
import { Logo } from '../atoms/Logo'
import { Icon } from '../atoms/Icon'

const navItems = [
  { label: 'Dashboard', path: '/admin/dashboard', icon: 'dashboard' },
  { label: 'Orders', path: '/admin/orders', icon: 'inventory_2' },
  { label: 'Devices', path: '/admin/devices', icon: 'devices_other' },
  { label: 'Pricing', path: '/admin/pricing', icon: 'payments' },
  { label: 'Payouts', path: '/admin/payouts', icon: 'account_balance' },
  { label: 'Revised Offers', path: '/admin/revised-offers', icon: 'price_change' },
]

const settingsItems = [
  { label: 'Email Templates', path: '/admin/settings/email', icon: 'mail' },
  { label: 'Shipping Settings', path: '/admin/settings/shipping', icon: 'local_shipping' },
  { label: 'Shipping Label', path: '/admin/shipping-label', icon: 'qr_code_2' },
]

function NavItem({ item }) {
  return (
    <NavLink to={item.path} style={{ textDecoration: 'none' }}>
      {({ isActive }) => (
        <Flex
          align="center"
          gap={3}
          px={4}
          py={3}
          borderRadius="lg"
          color={isActive ? 'var(--chakra-colors-primary)' : 'var(--chakra-colors-muted)'}
          bg={isActive ? 'rgba(37, 99, 235, 0.08)' : 'transparent'}
          fontWeight={isActive ? 'bold' : 'medium'}
          borderRight={isActive ? '4px solid' : '4px solid transparent'}
          borderColor={isActive ? 'var(--chakra-colors-primary)' : 'transparent'}
          _hover={{ bg: 'var(--chakra-colors-surface-low)', color: 'var(--chakra-colors-primary)' }}
          transition="all 0.2s"
        >
          <Icon name={item.icon} size={20} filled={isActive} />
          <Text fontSize="sm">{item.label}</Text>
        </Flex>
      )}
    </NavLink>
  )
}

export function AdminSidebar() {
  return (
    <Box
      as="nav"
      position="fixed"
      left={0}
      top={0}
      h="100vh"
      w={{ base: 'full', md: '256px' }}
      bg="surface"
      borderRight="1px solid"
      borderColor="border"
      display={{ base: 'none', md: 'flex' }}
      flexDirection="column"
      zIndex={50}
      boxShadow="md"
    >
      <Box p={6}>
        <Logo variant="admin" to="/admin/dashboard" />
      </Box>
      <Flex flex={1} direction="column" gap={1} px={3} overflowY="auto">
        {navItems.map((item) => (
          <NavItem key={item.path} item={item} />
        ))}
        <Separator my={3} />
        <Text px={4} fontSize="xs" fontWeight="semibold" color="muted" textTransform="uppercase" mb={1}>
          Settings
        </Text>
        {settingsItems.map((item) => (
          <NavItem key={item.path} item={item} />
        ))}
      </Flex>
    </Box>
  )
}
