import { Box, Flex, Text } from '@chakra-ui/react'
import { useNavigate } from 'react-router-dom'
import { ProgressStep } from '../molecules/ProgressStep'
import { Button } from '../atoms/Button'
import { SectionTitle } from '../atoms/SectionTitle'

const QUOTE_STEPS = ['iPhone', 'Storage', 'Network', 'Lock', 'Condition', 'Quote', 'Checkout', 'Bank', 'Confirm']

export function QuoteStepLayout({ step, title, subtitle, children, onBack, onContinue, continueLabel = 'Continue', continueDisabled = false, showNav = true }) {
  const navigate = useNavigate()

  return (
    <Box maxW="900px" mx="auto" px={{ base: 5, md: 10 }} py={8}>
      <ProgressStep steps={QUOTE_STEPS.slice(0, 6)} currentStep={step} />
      <SectionTitle title={title} subtitle={subtitle} align="center" />
      <Box mb={8}>{children}</Box>
      {showNav && (
        <Flex justify="space-between" gap={4}>
          <Button variant="outline" onClick={onBack || (() => navigate(-1))}>
            Back
          </Button>
          {onContinue && (
            <Button onClick={onContinue} disabled={continueDisabled}>
              {continueLabel}
            </Button>
          )}
        </Flex>
      )}
    </Box>
  )
}
