import { useParams } from 'react-router-dom'
import { Grid, Flex, Text } from '@chakra-ui/react'
import { AdminLayout } from '../../components/templates/AdminLayout'
import { Card } from '../../components/atoms/Card'
import { StatusBadge } from '../../components/molecules/StatusBadge'
import { Button } from '../../components/atoms/Button'
import { getRevisedOfferById } from '../../data/mockData'

export function RevisedOfferDetails() {
  const { id } = useParams()
  const offer = getRevisedOfferById(id)

  if (!offer) {
    return <AdminLayout title="Offer Not Found"><Text color="muted">No revised offer found.</Text></AdminLayout>
  }

  return (
    <AdminLayout title={`Revised Offer ${offer.id}`} subtitle={`Order ${offer.orderId}`}>
      <Flex justify="space-between" align="center" mb={6}>
        <StatusBadge status={offer.status} />
        <Flex gap={3}>
          <Button variant="outline" size="sm">Resend Email</Button>
          <Button size="sm">Approve Payout</Button>
        </Flex>
      </Flex>
      <Grid templateColumns={{ base: '1fr', md: '1fr 1fr' }} gap={6}>
        <Card>
          <Text fontWeight="bold" mb={4}>Offer Details</Text>
          {[
            ['Customer', offer.customer],
            ['Device', offer.device],
            ['Condition', offer.condition],
            ['Original Quote', `£${offer.originalQuote}`],
            ['Revised Quote', `£${offer.revisedQuote}`],
            ['Difference', `£${offer.originalQuote - offer.revisedQuote}`],
            ['Date', offer.date],
          ].map(([l, v]) => (
            <Flex key={l} justify="space-between" py={2} borderBottom="1px solid" borderColor="border">
              <Text fontSize="sm" color="muted">{l}</Text>
              <Text fontSize="sm" fontWeight="medium">{v}</Text>
            </Flex>
          ))}
        </Card>
        <Card>
          <Text fontWeight="bold" mb={4}>Reason for Revision</Text>
          <Text color="muted" fontSize="sm">{offer.reason}</Text>
        </Card>
      </Grid>
    </AdminLayout>
  )
}
