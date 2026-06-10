import { Box, Text, Heading } from '@chakra-ui/react'
import { CustomerLayout } from '../../components/templates/CustomerLayout'
import { PageHero } from '../../components/molecules/PageHero'

const policies = {
  buyback: {
    title: 'Buyback Policy',
    subtitle: 'How we buy, inspect, and pay for your iPhone',
    sections: [
      { heading: 'Accepted Devices', content: 'We currently accept iPhone 12 and newer models. All devices must power on and not be reported lost or stolen.' },
      { heading: 'Condition Assessment', content: 'Devices are assessed as Excellent, Fair, or Poor. Our inspection team verifies the condition upon receipt. Revised offers may be issued if the condition differs from your quote.' },
      { heading: 'Payment', content: 'Payment is made via bank transfer within 24 hours after inspection approval. You must provide valid UK bank details.' },
      { heading: 'Returns', content: 'If you decline a revised offer, you may request a free return of your device. Returns are shipped via Royal Mail tracked service.' },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    subtitle: 'The terms governing your use of iBack UK services',
    sections: [
      { heading: 'Agreement', content: 'By using iBack UK services, you agree to these terms. You confirm you are the legal owner of the device being sold.' },
      { heading: 'Quotes', content: 'Online quotes are valid for 48 hours. Final payment is based on inspection results.' },
      { heading: 'Shipping', content: 'Free Royal Mail tracked shipping labels are provided. You are responsible for packaging your device securely.' },
      { heading: 'Liability', content: 'iBack UK is not liable for devices lost in transit when using our provided shipping label. Insurance is included up to the quoted value.' },
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    subtitle: 'How we collect, use, and protect your personal data',
    sections: [
      { heading: 'Data Collection', content: 'We collect personal information including name, email, address, and bank details solely for processing your buyback order and payment.' },
      { heading: 'Data Usage', content: 'Your data is used to process orders, send shipping labels, and make payments. We do not sell your personal data to third parties.' },
      { heading: 'Data Security', content: 'Bank details are encrypted and masked in our admin systems. We comply with UK GDPR requirements.' },
      { heading: 'Your Rights', content: 'You may request access to, correction of, or deletion of your personal data by contacting our support team.' },
    ],
  },
}

export function PolicyPage({ type = 'buyback' }) {
  const policy = policies[type]
  return (
    <CustomerLayout>
      <PageHero title={policy.title} subtitle={policy.subtitle} />
      <Box maxW="800px" mx="auto" px={{ base: 4, md: 8 }} py={12}>
        {policy.sections.map((s) => (
          <Box key={s.heading} mb={8}>
            <Heading as="h3" size="md" mb={3} color="secondary">
              {s.heading}
            </Heading>
            <Text color="muted" lineHeight="tall" fontSize="sm">
              {s.content}
            </Text>
          </Box>
        ))}
      </Box>
    </CustomerLayout>
  )
}

export function BuybackPolicy() {
  return <PolicyPage type="buyback" />
}
export function Terms() {
  return <PolicyPage type="terms" />
}
export function PrivacyPolicy() {
  return <PolicyPage type="privacy" />
}
