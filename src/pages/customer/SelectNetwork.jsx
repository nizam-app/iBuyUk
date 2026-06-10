import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Grid } from '@chakra-ui/react'
import { QuoteWizardLayout } from '../../components/templates/QuoteWizardLayout'
import { QuoteStepLayout } from '../../components/organisms/QuoteStepLayout'
import { SelectionCard } from '../../components/molecules/SelectionCard'
import { networkOptions } from '../../data/mockData'
import { useQuote } from '../../context/QuoteContext'

export function SelectNetwork() {
  const navigate = useNavigate()
  const { quote, updateQuote } = useQuote()
  const [selected, setSelected] = useState(quote.network)

  return (
    <QuoteWizardLayout>
      <QuoteStepLayout
        step={2}
        title="Select Network Status"
        subtitle="Is your iPhone unlocked or locked to a network?"
        onBack={() => navigate('/quote/storage')}
        onContinue={() => { updateQuote({ network: selected }); navigate('/quote/lock') }}
        continueDisabled={!selected}
      >
        <Grid templateColumns={{ base: '1fr', md: 'repeat(2, 1fr)' }} gap={4}>
          {networkOptions.map((opt) => (
            <SelectionCard key={opt.id} title={opt.label} description={opt.description} icon={opt.id === 'unlocked' ? 'lock_open' : 'lock'} selected={selected === opt.id} onClick={() => setSelected(opt.id)} />
          ))}
        </Grid>
      </QuoteStepLayout>
    </QuoteWizardLayout>
  )
}
