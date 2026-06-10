import { useParams } from 'react-router-dom'
import { Box, Flex, Text, Grid } from '@chakra-ui/react'
import { CustomerLayout } from '../../components/templates/CustomerLayout'
import { Card } from '../../components/atoms/Card'
import { Button } from '../../components/atoms/Button'
import { Icon } from '../../components/atoms/Icon'
import { SectionTitle } from '../../components/atoms/SectionTitle'
import { shippingLabels } from '../../data/mockData'

export function CustomerShippingLabel() {
  const { id } = useParams()
  const label = shippingLabels[id]

  if (!label || !label.ready) {
    return (
      <CustomerLayout>
        <Box maxW="600px" mx="auto" px={5} py={20} textAlign="center">
          <Flex w={16} h={16} bg="orange.50" borderRadius="full" align="center" justify="center" mx="auto" mb={4}>
            <Icon name="hourglass_empty" size={32} color="var(--chakra-colors-orange-500)" />
          </Flex>
          <SectionTitle title="Shipping Label Not Ready" subtitle={label?.message || 'Your shipping label is being generated. Please check back shortly.'} align="center" />
          <Button variant="outline" mt={4}>Refresh</Button>
        </Box>
      </CustomerLayout>
    )
  }

  return (
    <CustomerLayout>
      <Box maxW="800px" mx="auto" px={{ base: 5, md: 10 }} py={12}>
        <SectionTitle title="Your Shipping Label" subtitle={`Order ${id} — Ship your iPhone for free`} align="center" />
        <Card mb={6}>
          <Flex align="center" gap={4} mb={6}>
            <Flex w={12} h={12} bg="red.50" borderRadius="lg" align="center" justify="center">
              <Icon name="local_post_office" color="#c8102e" />
            </Flex>
            <Box>
              <Text fontWeight="bold" fontSize="lg">{label.provider}</Text>
              <Text fontSize="sm" color="muted">{label.service}</Text>
            </Box>
          </Flex>
          <Grid templateColumns={{ base: '1fr', md: '1fr 1fr' }} gap={4}>
            <Box p={4} bg="surface.low" borderRadius="lg">
              <Text fontSize="xs" color="muted">Tracking Number</Text>
              <Text fontWeight="semibold">{label.trackingNumber}</Text>
            </Box>
            <Box p={4} bg="surface.low" borderRadius="lg">
              <Text fontSize="xs" color="muted">Service</Text>
              <Text fontWeight="semibold">{label.service}</Text>
            </Box>
          </Grid>
        </Card>
        <Flex gap={4} justify="center" flexWrap="wrap">
          <Button><Icon name="download" size={18} /> Download Royal Mail Label</Button>
          <Button variant="outline"><Icon name="picture_as_pdf" size={18} /> Manual PDF Fallback</Button>
        </Flex>
        <Text fontSize="sm" color="muted" textAlign="center" mt={6}>Print this label and attach it to your package. Drop off at any Royal Mail post office or Postbox.</Text>
      </Box>
    </CustomerLayout>
  )
}
