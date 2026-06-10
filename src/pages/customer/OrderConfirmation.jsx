import { useNavigate } from 'react-router-dom'
import { Box, Flex, Text } from '@chakra-ui/react'
import { QuoteWizardLayout } from '../../components/templates/QuoteWizardLayout'
import { Card } from '../../components/atoms/Card'
import { Button } from '../../components/atoms/Button'
import { Icon } from '../../components/atoms/Icon'
import { SummaryCard } from '../../components/molecules/SummaryCard'
import { useQuote } from '../../context/QuoteContext'

export function OrderConfirmation() {
  const navigate = useNavigate()
  const { quote } = useQuote()

  return (
    <QuoteWizardLayout>
      <Box maxW="700px" mx="auto" px={{ base: 5, md: 10 }} py={12} textAlign="center">
        <Flex w={20} h={20} bg="brand.50" borderRadius="full" align="center" justify="center" mx="auto" mb={6}>
          <Icon name="check_circle" size={48} color="var(--chakra-colors-primary)" filled />
        </Flex>
        <Text fontSize="3xl" fontWeight="bold" mb={2} color="secondary">Order Confirmed!</Text>
        <Text color="muted" mb={2}>Your order number is <strong>{quote.orderId || 'BB-1025'}</strong></Text>
        <Text color="muted" mb={8}>We've sent a confirmation email to {quote.email || 'your email'}. Your free Royal Mail shipping label will be ready shortly.</Text>
        <Card mb={6} textAlign="left">
          <SummaryCard
            title="Order Details"
            items={[
              { label: 'Order ID', value: quote.orderId || 'BB-1025' },
              { label: 'Device', value: quote.modelName },
              { label: 'Storage', value: quote.storage },
              { label: 'Offer', value: `£${quote.quoteAmount}` },
            ]}
            total={quote.quoteAmount}
            showValidity={false}
          />
        </Card>
        <Flex gap={4} justify="center" flexWrap="wrap">
          <Button onClick={() => navigate(`/order/${quote.orderId || 'BB-1025'}/shipping-label`)}>View Shipping Label</Button>
          <Button variant="outline" onClick={() => navigate('/track-order')}>Track Order</Button>
        </Flex>
      </Box>
    </QuoteWizardLayout>
  )
}
