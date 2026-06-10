import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Grid } from '@chakra-ui/react'
import { QuoteWizardLayout } from '../../components/templates/QuoteWizardLayout'
import { QuoteStepLayout } from '../../components/organisms/QuoteStepLayout'
import { SelectionCard } from '../../components/molecules/SelectionCard'
import { lockOptions } from '../../data/mockData'
import { useQuote } from '../../context/QuoteContext'

export function SelectLock() {
  const navigate = useNavigate()
  const { quote, updateQuote } = useQuote()
  const [selected, setSelected] = useState(quote.lock)

  return (
    <QuoteWizardLayout>
      <QuoteStepLayout
        step={3}
        title="Select Lock Status"
        subtitle="Is Find My iPhone / Activation Lock enabled?"
        onBack={() => navigate('/quote/network')}
        onContinue={() => { updateQuote({ lock: selected }); navigate('/quote/condition') }}
        continueDisabled={!selected}
      >
        <Grid templateColumns={{ base: '1fr', md: 'repeat(2, 1fr)' }} gap={4}>
          {lockOptions.map((opt) => (
            <SelectionCard key={opt.id} title={opt.label} description={opt.description} icon={opt.id === 'no-lock' ? 'phonelink_lock' : 'phonelink_erase'} selected={selected === opt.id} onClick={() => setSelected(opt.id)} />
          ))}
        </Grid>
      </QuoteStepLayout>
    </QuoteWizardLayout>
  )
}
