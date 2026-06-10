import { useParams, useNavigate } from 'react-router-dom'
import { Box, Flex, Text, Grid } from '@chakra-ui/react'
import { CustomerLayout } from '../../components/templates/CustomerLayout'
import { Card } from '../../components/atoms/Card'
import { Button } from '../../components/atoms/Button'
import { SectionTitle } from '../../components/atoms/SectionTitle'
import { PageHero } from '../../components/molecules/PageHero'
import { StatusBadge } from '../../components/molecules/StatusBadge'
import { OrderTimeline } from '../../components/organisms/OrderTimeline'
import { getOrderById } from '../../data/mockData'

export function TrackOrderResult() {
  const { id } = useParams()
  const navigate = useNavigate()
  const order = getOrderById(id)

  if (!order) {
    return (
      <CustomerLayout>
        <Box maxW="500px" mx="auto" px={5} py={16} textAlign="center">
          <SectionTitle title="Order Not Found" subtitle="We couldn't find an order with that number." align="center" />
          <Button onClick={() => navigate('/track-order')}>Try Again</Button>
        </Box>
      </CustomerLayout>
    )
  }

  return (
    <CustomerLayout>
      <PageHero title={`Order ${order.id}`} subtitle={`${order.device} · ${order.storage}`} />
      <Box maxW="800px" mx="auto" px={{ base: 4, md: 8 }} py={12}>
        <Flex justify="flex-end" mb={6}>
          <StatusBadge status={order.status} />
        </Flex>
        <Grid templateColumns={{ base: '1fr', md: '1fr 1fr' }} gap={6}>
          <Card>
            <Text fontWeight="bold" mb={4}>Order Timeline</Text>
            <OrderTimeline completedSteps={order.timeline} />
          </Card>
          <Card>
            <Text fontWeight="bold" mb={4}>Order Details</Text>
            <Flex direction="column" gap={3}>
              {[
                ['Customer', order.customer],
                ['Device', `${order.device} ${order.storage}`],
                ['Condition', order.condition],
                ['Quote', `£${order.quote}`],
                ['Date', order.date],
              ].map(([label, value]) => (
                <Flex key={label} justify="space-between">
                  <Text fontSize="sm" color="muted">{label}</Text>
                  <Text fontSize="sm" fontWeight="medium">{value}</Text>
                </Flex>
              ))}
            </Flex>
            <Button variant="outline" w="full" mt={6} onClick={() => navigate(`/order/${order.id}/shipping-label`)}>View Shipping Label</Button>
          </Card>
        </Grid>
      </Box>
    </CustomerLayout>
  )
}
