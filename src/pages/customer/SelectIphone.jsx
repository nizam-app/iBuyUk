import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Box, Grid, Text } from '@chakra-ui/react'
import { QuoteWizardLayout } from '../../components/templates/QuoteWizardLayout'
import { QuoteStepLayout } from '../../components/organisms/QuoteStepLayout'
import { SelectionCard } from '../../components/molecules/SelectionCard'
import { SellSearchField } from '../../components/molecules/SellSearchField'
import { TrustBadgeStrip } from '../../components/molecules/TrustBadgeStrip'
import { iphoneModels } from '../../data/mockData'
import { useQuote } from '../../context/QuoteContext'

export function SelectIphone() {
  const navigate = useNavigate()
  const { updateQuote } = useQuote()
  const [selected, setSelected] = useState('')
  const [search, setSearch] = useState('')
  const filtered = iphoneModels.filter((m) => m.name.toLowerCase().includes(search.toLowerCase()))

  return (
    <QuoteWizardLayout>
      <Box bg="secondary" color="white" py={{ base: 8, md: 10 }} px={{ base: 4, md: 8 }} textAlign="center">
        <Text as="h1" fontSize={{ base: '2xl', md: '3xl' }} fontWeight="bold" mb={2}>
          Sell My iPhone for Cash
        </Text>
        <Text fontSize="md" opacity={0.9}>
          Easy, fast, and free — get your instant valuation below
        </Text>
      </Box>

      <TrustBadgeStrip />

      <QuoteStepLayout
        step={0}
        title="Select Your iPhone"
        subtitle="Search or choose your model to get started"
        onBack={() => navigate('/')}
        onContinue={() => {
          const model = iphoneModels.find((m) => m.id === selected)
          updateQuote({ modelId: selected, modelName: model?.name })
          navigate('/quote/storage')
        }}
        continueDisabled={!selected}
      >
        <Box mb={8}>
          <SellSearchField
            size="lg"
            placeholder="Enter your item e.g. iPhone 16 Pro"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onFind={() => {}}
            onKeyDown={() => {}}
          />
        </Box>
        <Grid templateColumns={{ base: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' }} gap={4}>
          {filtered.map((model) => (
            <SelectionCard
              key={model.id}
              title={model.name}
              image={model.image}
              selected={selected === model.id}
              onClick={() => setSelected(model.id)}
            />
          ))}
        </Grid>
        {filtered.length === 0 && (
          <Text textAlign="center" color="muted" py={8}>
            No models found. Try a different search term.
          </Text>
        )}
      </QuoteStepLayout>
    </QuoteWizardLayout>
  )
}
