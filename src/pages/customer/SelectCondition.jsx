import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Grid } from '@chakra-ui/react'
import { QuoteWizardLayout } from '../../components/templates/QuoteWizardLayout'
import { QuoteStepLayout } from '../../components/organisms/QuoteStepLayout'
import { SelectionCard } from '../../components/molecules/SelectionCard'
import { conditionOptions } from '../../data/mockData'
import { useQuote } from '../../context/QuoteContext'

export function SelectCondition() {
  const navigate = useNavigate()
  const { quote, updateQuote } = useQuote()
  const [selected, setSelected] = useState(quote.condition)

  return (
    <QuoteWizardLayout>
      <QuoteStepLayout
        step={4}
        title="Select Condition"
        subtitle="Be honest — our inspection team will verify the condition"
        onBack={() => navigate('/quote/lock')}
        onContinue={() => { updateQuote({ condition: selected }); navigate('/quote/instant-quote') }}
        continueDisabled={!selected}
        continueLabel="Get My Quote"
      >
        <Grid templateColumns={{ base: '1fr', md: 'repeat(3, 1fr)' }} gap={4}>
          {conditionOptions.map((opt) => (
            <SelectionCard key={opt.id} title={opt.label} description={opt.description} icon={opt.id === 'excellent' ? 'grade' : opt.id === 'fair' ? 'thumb_up' : 'build'} selected={selected === opt.id} onClick={() => setSelected(opt.id)} />
          ))}
        </Grid>
      </QuoteStepLayout>
    </QuoteWizardLayout>
  )
}
