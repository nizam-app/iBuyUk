import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Box, Flex, Text, Grid } from '@chakra-ui/react'
import { CustomerLayout } from '../../components/templates/CustomerLayout'
import { Card } from '../../components/atoms/Card'
import { Button } from '../../components/atoms/Button'
import { SectionTitle } from '../../components/atoms/SectionTitle'
import { ReturnRequestModal } from '../../components/modals/ReturnRequestModal'
import { getRevisedOfferById } from '../../data/mockData'

export function CustomerRevisedOffer() {
  const { id } = useParams()
  const navigate = useNavigate()
  const offer = getRevisedOfferById(id)
  const [returnModal, setReturnModal] = useState(false)
  const [accepted, setAccepted] = useState(false)

  if (!offer) {
    return (
      <CustomerLayout>
        <Box maxW="500px" mx="auto" px={5} py={16} textAlign="center">
          <SectionTitle title="Offer Not Found" align="center" />
          <Button onClick={() => navigate('/')}>Go Home</Button>
        </Box>
      </CustomerLayout>
    )
  }

  if (accepted) {
    return (
      <CustomerLayout>
        <Box maxW="500px" mx="auto" px={5} py={16} textAlign="center">
          <Text fontSize="2xl" fontWeight="bold" color="green.600" mb={4}>Revised Offer Accepted</Text>
          <Text color="muted">Payment of £{offer.revisedQuote} will be processed within 24 hours.</Text>
        </Box>
      </CustomerLayout>
    )
  }

  return (
    <CustomerLayout>
      <Box maxW="700px" mx="auto" px={{ base: 5, md: 10 }} py={12}>
        <SectionTitle title="Revised Offer" subtitle={`Order ${offer.orderId} — ${offer.device}`} align="center" />
        <Card mb={6}>
          <Text color="muted" fontSize="sm" mb={4}>{offer.reason}</Text>
          <Grid templateColumns="1fr 1fr" gap={4} mb={6}>
            <Box p={4} bg="surface.low" borderRadius="lg" textAlign="center">
              <Text fontSize="xs" color="muted">Original Quote</Text>
              <Text fontSize="2xl" fontWeight="bold" textDecoration="line-through" color="muted">£{offer.originalQuote}</Text>
            </Box>
            <Box p={4} bg="brand.50" borderRadius="lg" textAlign="center">
              <Text fontSize="xs" color="muted">Revised Offer</Text>
              <Text fontSize="2xl" fontWeight="bold" color="primary">£{offer.revisedQuote}</Text>
            </Box>
          </Grid>
          <Flex gap={4} justify="center" flexWrap="wrap">
            <Button variant="secondary" onClick={() => setAccepted(true)}>Accept Revised Offer</Button>
            <Button variant="outline" onClick={() => setReturnModal(true)}>Request Free Return</Button>
          </Flex>
        </Card>
        <ReturnRequestModal open={returnModal} onOpenChange={setReturnModal} onConfirm={() => navigate('/')} />
      </Box>
    </CustomerLayout>
  )
}
