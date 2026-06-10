import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Grid } from '@chakra-ui/react'
import { QuoteWizardLayout } from '../../components/templates/QuoteWizardLayout'
import { QuoteStepLayout } from '../../components/organisms/QuoteStepLayout'
import { SelectionCard } from '../../components/molecules/SelectionCard'
import { storageOptions } from '../../data/mockData'
import { useQuote } from '../../context/QuoteContext'

export function SelectStorage() {
  const navigate = useNavigate()
  const { quote, updateQuote } = useQuote()
  const [selected, setSelected] = useState(quote.storage)

  return (
    <QuoteWizardLayout>
      <QuoteStepLayout
        step={1}
        title="Select Storage Size"
        subtitle={`Storage capacity of your ${quote.modelName || 'iPhone'}`}
        onBack={() => navigate('/quote/select-iphone')}
        onContinue={() => { updateQuote({ storage: selected }); navigate('/quote/network') }}
        continueDisabled={!selected}
      >
        <Grid templateColumns={{ base: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' }} gap={4}>
          {storageOptions.map((s) => (
            <SelectionCard key={s} title={s} icon="storage" selected={selected === s} onClick={() => setSelected(s)} />
          ))}
        </Grid>
      </QuoteStepLayout>
    </QuoteWizardLayout>
  )
}
