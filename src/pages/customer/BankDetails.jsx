import { useNavigate } from 'react-router-dom'
import { Grid, Flex, Text, Box } from '@chakra-ui/react'
import { QuoteWizardLayout } from '../../components/templates/QuoteWizardLayout'
import { QuoteStepLayout } from '../../components/organisms/QuoteStepLayout'
import { TextField } from '../../components/molecules/FormField'
import { SummaryCard } from '../../components/molecules/SummaryCard'
import { Icon } from '../../components/atoms/Icon'
import { useQuote } from '../../context/QuoteContext'
import { PAYMENT_TEXT } from '../../data/mockData'

export function BankDetails() {
  const navigate = useNavigate()
  const { quote, updateQuote } = useQuote()

  return (
    <QuoteWizardLayout>
      <QuoteStepLayout
        step={7}
        title="Bank Details"
        subtitle="Where should we send your payment?"
        onBack={() => navigate('/quote/checkout')}
        onContinue={() => {
          updateQuote({ orderId: `BB-${Date.now().toString().slice(-4)}` })
          navigate('/quote/confirmation')
        }}
        continueLabel="Complete Order"
      >
        <Grid templateColumns={{ base: '1fr', lg: '2fr 1fr' }} gap={8}>
          <Flex direction="column" gap={4}>
            <Box p={4} bg="brand.50" borderRadius="lg" display="flex" gap={3} align="center">
              <Icon name="lock" color="var(--chakra-colors-primary)" />
              <Text fontSize="sm" color="muted">Your bank details are encrypted and stored securely.</Text>
            </Box>
            <TextField label="Account Holder Name" required value={quote.accountHolder} onChange={(e) => updateQuote({ accountHolder: e.target.value })} />
            <TextField label="Sort Code" required placeholder="00-00-00" value={quote.sortCode} onChange={(e) => updateQuote({ sortCode: e.target.value })} />
            <TextField label="Account Number" required value={quote.accountNumber} onChange={(e) => updateQuote({ accountNumber: e.target.value })} />
            <Text fontSize="xs" color="muted">{PAYMENT_TEXT}</Text>
          </Flex>
          <SummaryCard items={[{ label: 'Total Offer', value: `£${quote.quoteAmount}` }]} total={quote.quoteAmount} />
        </Grid>
      </QuoteStepLayout>
    </QuoteWizardLayout>
  )
}
