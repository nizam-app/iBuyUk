import { Box, Flex, Grid, Text } from '@chakra-ui/react'
import { useNavigate } from 'react-router-dom'
import { CustomerLayout } from '../../components/templates/CustomerLayout'
import { Button } from '../../components/atoms/Button'
import { Icon } from '../../components/atoms/Icon'
import { TrustBadgeStrip } from '../../components/molecules/TrustBadgeStrip'
import { QUOTE_VALIDITY, PAYMENT_TEXT } from '../../data/mockData'

const steps = [
  {
    icon: 'smartphone',
    title: 'Tell us about your iPhone',
    desc: 'Select your model, storage, network status, and condition. Our instant valuation takes less than two minutes.',
  },
  {
    icon: 'request_quote',
    title: 'Lock in your price',
    desc: `${QUOTE_VALIDITY}. The price you see is the price we pay — no haggling, no hidden fees.`,
  },
  {
    icon: 'mark_email_read',
    title: 'Send it for free',
    desc: 'We email you a prepaid Royal Mail shipping label. Pack your iPhone securely and drop it at any Post Office.',
  },
  {
    icon: 'fact_check',
    title: 'We inspect your device',
    desc: 'Our technicians check your iPhone on the same day it arrives. If everything matches, we approve your payout.',
  },
  {
    icon: 'account_balance',
    title: 'Get paid fast',
    desc: PAYMENT_TEXT,
  },
]

const tips = [
  { icon: 'lock_reset', text: 'Turn off Find My iPhone before sending' },
  { icon: 'delete_forever', text: 'Back up and erase your data' },
  { icon: 'battery_charging_full', text: 'Charge the battery to at least 50%' },
  { icon: 'inventory_2', text: 'No need to include charger or box' },
]

export function HowItWorks() {
  const navigate = useNavigate()

  return (
    <CustomerLayout>
      <Box bg="secondary" color="white" py={{ base: 10, md: 14 }} px={{ base: 4, md: 8 }} textAlign="center">
        <Text as="h1" fontSize={{ base: '3xl', md: '4xl' }} fontWeight="bold" mb={4}>
          How It Works
        </Text>
        <Text fontSize="md" maxW="xl" mx="auto" opacity={0.9}>
          Selling your iPhone with iBack UK is quick, free, and hassle-free. Here is everything you need to know.
        </Text>
      </Box>

      <TrustBadgeStrip />

      <Box py={{ base: 12, md: 16 }} px={{ base: 4, md: 8 }}>
        <Box maxW="900px" mx="auto">
          <Flex direction="column" gap={8}>
            {steps.map((step, i) => (
              <Flex key={step.title} gap={6} align="flex-start">
                <Flex
                  w={12}
                  h={12}
                  borderRadius="full"
                  bg="primary"
                  color="white"
                  align="center"
                  justify="center"
                  fontWeight="bold"
                  fontSize="lg"
                  flexShrink={0}
                >
                  {i + 1}
                </Flex>
                <Box flex={1} pb={8} borderBottom={i < steps.length - 1 ? '1px solid' : 'none'} borderColor="border">
                  <Flex align="center" gap={2} mb={2}>
                    <Icon name={step.icon} size={22} color="var(--chakra-colors-primary)" />
                    <Text fontWeight="bold" fontSize="lg" color="secondary">
                      {step.title}
                    </Text>
                  </Flex>
                  <Text fontSize="sm" color="muted" lineHeight="tall">
                    {step.desc}
                  </Text>
                </Box>
              </Flex>
            ))}
          </Flex>
        </Box>
      </Box>

      <Box py={{ base: 10, md: 14 }} px={{ base: 4, md: 8 }} bg="surface.low">
        <Box maxW="900px" mx="auto">
          <Text as="h2" fontSize="xl" fontWeight="bold" color="secondary" textAlign="center" mb={8}>
            Before you send
          </Text>
          <Grid templateColumns={{ base: '1fr', sm: 'repeat(2, 1fr)' }} gap={4}>
            {tips.map((tip) => (
              <Flex key={tip.text} align="center" gap={3} bg="white" p={4} borderRadius="md" border="1px solid" borderColor="border">
                <Icon name={tip.icon} size={24} color="var(--chakra-colors-primary)" />
                <Text fontSize="sm" color="fg">
                  {tip.text}
                </Text>
              </Flex>
            ))}
          </Grid>
        </Box>
      </Box>

      <Box py={{ base: 10, md: 14 }} px={{ base: 4, md: 8 }} textAlign="center">
        <Text fontSize="lg" fontWeight="semibold" color="secondary" mb={4}>
          Ready to sell your iPhone?
        </Text>
        <Button size="lg" onClick={() => navigate('/quote/select-iphone')}>
          Get My Instant Quote
        </Button>
      </Box>
    </CustomerLayout>
  )
}
