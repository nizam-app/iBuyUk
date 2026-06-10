import { useState } from 'react'
import { Flex, Text, Box } from '@chakra-ui/react'
import { AdminLayout } from '../../components/templates/AdminLayout'
import { Card } from '../../components/atoms/Card'
import { TextField } from '../../components/molecules/FormField'
import { Button } from '../../components/atoms/Button'
import { Icon } from '../../components/atoms/Icon'
import { shippingLabels } from '../../data/mockData'

export function ShippingLabel() {
  const [orderId, setOrderId] = useState('BB-1024')
  const label = shippingLabels[orderId]

  return (
    <AdminLayout title="Shipping Label Utility" subtitle="Generate and manage Royal Mail shipping labels">
      <Card maxW="600px" mb={6}>
        <TextField label="Order ID" value={orderId} onChange={(e) => setOrderId(e.target.value.toUpperCase())} placeholder="BB-1024" />
        <Button mt={4}>Generate Label</Button>
      </Card>
      {label?.ready ? (
        <Card maxW="600px">
          <Flex align="center" gap={3} mb={4}>
            <Icon name="local_post_office" color="#c8102e" />
            <Box>
              <Text fontWeight="bold">{label.provider} — {label.service}</Text>
              <Text fontSize="sm" color="muted">Tracking: {label.trackingNumber}</Text>
            </Box>
          </Flex>
          <Flex gap={3}>
            <Button><Icon name="download" size={18} /> Download Label</Button>
            <Button variant="outline"><Icon name="picture_as_pdf" size={18} /> Manual PDF</Button>
          </Flex>
        </Card>
      ) : (
        <Card maxW="600px" textAlign="center" py={8}>
          <Icon name="hourglass_empty" size={40} color="var(--chakra-colors-muted)" />
          <Text mt={3} color="muted">{label?.message || 'Enter an order ID to generate a label'}</Text>
        </Card>
      )}
    </AdminLayout>
  )
}
