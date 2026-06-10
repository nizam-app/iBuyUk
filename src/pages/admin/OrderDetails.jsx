import { useParams } from 'react-router-dom'
import { Grid, Flex, Text, Box } from '@chakra-ui/react'
import { AdminLayout } from '../../components/templates/AdminLayout'
import { Card } from '../../components/atoms/Card'
import { StatusBadge } from '../../components/molecules/StatusBadge'
import { OrderTimeline } from '../../components/organisms/OrderTimeline'
import { Button } from '../../components/atoms/Button'
import { getOrderById } from '../../data/mockData'

export function OrderDetails() {
  const { id } = useParams()
  const order = getOrderById(id)

  if (!order) {
    return (
      <AdminLayout title="Order Not Found">
        <Text color="muted">No order found with ID {id}</Text>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout title={`Order ${order.id}`} subtitle={`${order.customer} — ${order.device}`}>
      <Flex justify="space-between" align="center" mb={6}>
        <StatusBadge status={order.status} />
        <Flex gap={3}>
          <Button variant="outline" size="sm">Send Email</Button>
          <Button size="sm">Update Status</Button>
        </Flex>
      </Flex>
      <Grid templateColumns={{ base: '1fr', lg: '1fr 1fr' }} gap={6}>
        <Card>
          <Text fontWeight="bold" mb={4}>Order Timeline</Text>
          <OrderTimeline completedSteps={order.timeline} />
        </Card>
        <Flex direction="column" gap={6}>
          <Card>
            <Text fontWeight="bold" mb={4}>Device Details</Text>
            {[
              ['Device', `${order.device} ${order.storage}`],
              ['Condition', order.condition],
              ['Network', order.network],
              ['Lock Status', order.lock],
              ['Quote', `£${order.quote}`],
            ].map(([l, v]) => (
              <Flex key={l} justify="space-between" py={2} borderBottom="1px solid" borderColor="border">
                <Text fontSize="sm" color="muted">{l}</Text>
                <Text fontSize="sm" fontWeight="medium">{v}</Text>
              </Flex>
            ))}
          </Card>
          <Card>
            <Text fontWeight="bold" mb={4}>Customer Details</Text>
            {[
              ['Name', order.customer],
              ['Email', order.email],
              ['Phone', order.phone],
              ['Address', order.address],
            ].map(([l, v]) => (
              <Flex key={l} justify="space-between" py={2} borderBottom="1px solid" borderColor="border">
                <Text fontSize="sm" color="muted">{l}</Text>
                <Text fontSize="sm" fontWeight="medium" maxW="60%" textAlign="right">{v}</Text>
              </Flex>
            ))}
          </Card>
          <Card>
            <Text fontWeight="bold" mb={4}>Bank Details (Masked)</Text>
            {[
              ['Bank', order.bankName],
              ['Account Holder', order.accountHolder],
              ['Sort Code', order.sortCode],
              ['Account Number', order.accountNumber],
            ].map(([l, v]) => (
              <Flex key={l} justify="space-between" py={2} borderBottom="1px solid" borderColor="border">
                <Text fontSize="sm" color="muted">{l}</Text>
                <Text fontSize="sm" fontWeight="medium" fontFamily="mono">{v}</Text>
              </Flex>
            ))}
          </Card>
        </Flex>
      </Grid>
    </AdminLayout>
  )
}
