import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Box, Flex, Text } from '@chakra-ui/react'
import { CustomerLayout } from '../../components/templates/CustomerLayout'
import { Card } from '../../components/atoms/Card'
import { Button } from '../../components/atoms/Button'
import { TextField } from '../../components/molecules/FormField'
import { PageHero } from '../../components/molecules/PageHero'
import { Icon } from '../../components/atoms/Icon'
import { getOrderById } from '../../data/mockData'

export function TrackOrder() {
  const navigate = useNavigate()
  const [orderId, setOrderId] = useState('')
  const [error, setError] = useState('')

  const handleSearch = () => {
    const order = getOrderById(orderId.trim().toUpperCase())
    if (order) {
      setError('')
      navigate(`/track-order/${order.id}`)
    } else {
      setError('Order not found. Please check your order number and try again.')
    }
  }

  return (
    <CustomerLayout>
      <PageHero title="Track My Order" subtitle="Enter your order number to see the latest status" />
      <Box maxW="500px" mx="auto" px={5} py={12}>
        <Card>
          <TextField
            label="Order Number"
            placeholder="e.g. BB-1024"
            value={orderId}
            onChange={(e) => {
              setOrderId(e.target.value)
              setError('')
            }}
            error={error}
          />
          <Button w="full" mt={4} onClick={handleSearch}>
            Track Order
          </Button>
        </Card>
        {error && (
          <Flex mt={4} p={4} bg="red.50" borderRadius="md" align="center" gap={3} border="1px solid" borderColor="red.200">
            <Icon name="error" color="var(--chakra-colors-red-500)" />
            <Text fontSize="sm" color="red.700">
              {error}
            </Text>
          </Flex>
        )}
        <Text fontSize="xs" color="muted" textAlign="center" mt={6}>
          Try order number BB-1024 for a demo
        </Text>
      </Box>
    </CustomerLayout>
  )
}
