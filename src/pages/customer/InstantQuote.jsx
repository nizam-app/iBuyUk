import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Box, Flex, Text, Spinner } from '@chakra-ui/react'
import { QuoteWizardLayout } from '../../components/templates/QuoteWizardLayout'
import { QuoteStepLayout } from '../../components/organisms/QuoteStepLayout'
import { SummaryCard } from '../../components/molecules/SummaryCard'
import { Card } from '../../components/atoms/Card'
import { Icon } from '../../components/atoms/Icon'
import { useQuote } from '../../context/QuoteContext'
import { networkOptions, lockOptions, conditionOptions } from '../../data/mockData'

export function InstantQuote() {
  const navigate = useNavigate()
  const { quote } = useQuote()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500)
    return () => clearTimeout(timer)
  }, [])

  const networkLabel = networkOptions.find((n) => n.id === quote.network)?.label
  const lockLabel = lockOptions.find((l) => l.id === quote.lock)?.label
  const conditionLabel = conditionOptions.find((c) => c.id === quote.condition)?.label

  if (loading) {
    return (
      <QuoteWizardLayout>
        <Flex direction="column" align="center" justify="center" minH="60vh" gap={4}>
          <Spinner size="xl" color="primary" />
          <Text fontSize="lg" fontWeight="semibold">Calculating your instant quote...</Text>
          <Text color="muted" fontSize="sm">This usually takes just a moment</Text>
        </Flex>
      </QuoteWizardLayout>
    )
  }

  return (
    <QuoteWizardLayout>
      <QuoteStepLayout
        step={5}
        title="Your Instant Quote"
        subtitle="Here's what we'll pay for your iPhone"
        onBack={() => navigate('/quote/condition')}
        onContinue={() => navigate('/quote/checkout')}
        continueLabel="Accept & Continue"
      >
        <Flex direction={{ base: 'column', md: 'row' }} gap={6}>
          <Box flex={1}>
            <Card bg="primary" color="white" textAlign="center" p={8} borderColor="primary">
              <Text fontSize="sm" opacity={0.9}>Your Offer</Text>
              <Text fontSize="5xl" fontWeight="bold" my={2}>£{quote.quoteAmount}</Text>
              <Flex align="center" justify="center" gap={2} fontSize="sm" opacity={0.9}>
                <Icon name="schedule" size={16} color="white" />
                Quote valid for 48 hours
              </Flex>
            </Card>
          </Box>
          <Box flex={1}>
            <SummaryCard
              items={[
                { label: 'Device', value: quote.modelName },
                { label: 'Storage', value: quote.storage },
                { label: 'Network', value: networkLabel },
                { label: 'Lock Status', value: lockLabel },
                { label: 'Condition', value: conditionLabel },
              ]}
              total={quote.quoteAmount}
            />
          </Box>
        </Flex>
      </QuoteStepLayout>
    </QuoteWizardLayout>
  )
}
