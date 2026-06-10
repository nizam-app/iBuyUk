import { useNavigate } from 'react-router-dom'
import { Grid, Flex } from '@chakra-ui/react'
import { QuoteWizardLayout } from '../../components/templates/QuoteWizardLayout'
import { QuoteStepLayout } from '../../components/organisms/QuoteStepLayout'
import { TextField } from '../../components/molecules/FormField'
import { SummaryCard } from '../../components/molecules/SummaryCard'
import { useQuote } from '../../context/QuoteContext'

export function Checkout() {
  const navigate = useNavigate()
  const { quote, updateQuote } = useQuote()

  return (
    <QuoteWizardLayout>
      <QuoteStepLayout
        step={6}
        title="Checkout"
        subtitle="Enter your shipping details"
        onBack={() => navigate('/quote/instant-quote')}
        onContinue={() => navigate('/quote/bank-details')}
        continueLabel="Continue to Bank Details"
      >
        <Grid templateColumns={{ base: '1fr', lg: '2fr 1fr' }} gap={8}>
          <Flex direction="column" gap={4}>
            <Grid templateColumns={{ base: '1fr', sm: '1fr 1fr' }} gap={4}>
              <TextField label="First Name" required value={quote.firstName} onChange={(e) => updateQuote({ firstName: e.target.value })} />
              <TextField label="Last Name" required value={quote.lastName} onChange={(e) => updateQuote({ lastName: e.target.value })} />
            </Grid>
            <TextField label="Email" type="email" required value={quote.email} onChange={(e) => updateQuote({ email: e.target.value })} />
            <TextField label="Phone" type="tel" required value={quote.phone} onChange={(e) => updateQuote({ phone: e.target.value })} />
            <TextField label="Address Line 1" required value={quote.addressLine1} onChange={(e) => updateQuote({ addressLine1: e.target.value })} />
            <TextField label="Address Line 2" value={quote.addressLine2} onChange={(e) => updateQuote({ addressLine2: e.target.value })} />
            <Grid templateColumns={{ base: '1fr', sm: '1fr 1fr' }} gap={4}>
              <TextField label="City" required value={quote.city} onChange={(e) => updateQuote({ city: e.target.value })} />
              <TextField label="Postcode" required value={quote.postcode} onChange={(e) => updateQuote({ postcode: e.target.value })} />
            </Grid>
          </Flex>
          <SummaryCard
            items={[
              { label: 'Device', value: quote.modelName },
              { label: 'Storage', value: quote.storage },
              { label: 'Condition', value: quote.condition },
            ]}
            total={quote.quoteAmount}
          />
        </Grid>
      </QuoteStepLayout>
    </QuoteWizardLayout>
  )
}
