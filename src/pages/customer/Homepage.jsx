import { useState } from 'react'
import { Box, Flex, Grid, Text } from '@chakra-ui/react'
import { useNavigate } from 'react-router-dom'
import { CustomerLayout } from '../../components/templates/CustomerLayout'
import { Button } from '../../components/atoms/Button'
import { Icon } from '../../components/atoms/Icon'
import { TrustBadgeStrip } from '../../components/molecules/TrustBadgeStrip'
import { SellSearchField } from '../../components/molecules/SellSearchField'
import { ProductSellCard } from '../../components/molecules/ProductSellCard'
import { ReviewCard } from '../../components/molecules/ReviewCard'
import { QUOTE_VALIDITY, PAYMENT_TEXT, iphoneModels } from '../../data/mockData'

const steps = [
  { icon: 'search', title: 'Get Your Price', desc: 'Search for your iPhone and answer a few quick questions.' },
  { icon: 'local_shipping', title: 'Send For Free', desc: 'Print your free Royal Mail label and post your device.' },
  { icon: 'fact_check', title: 'We Inspect', desc: 'Our team checks your device the same day we receive it.' },
  { icon: 'payments', title: 'Get Paid Fast', desc: PAYMENT_TEXT },
]

const reviews = [
  { name: 'Sarah T.', text: 'Sold my iPhone 15 Pro in minutes. Payment landed the next day after inspection. Brilliant service!' },
  { name: 'Mark D.', text: 'Much easier than listing on marketplace sites. Free postage and a fair price — exactly as quoted.' },
  { name: 'Priya K.', text: 'Used iBack UK twice now. Both times the quote matched what I was paid. Highly recommend.' },
  { name: 'James M.', text: 'Quick, honest, and hassle-free. The tracking page kept me updated every step of the way.' },
]

const homepageFaqs = [
  {
    q: 'How long does it take to get paid?',
    a: 'Once we receive your device, we typically inspect it and process your bank transfer on the same working day.',
  },
  {
    q: 'Do I need to send the charger?',
    a: 'No, we only need the device itself. Please keep your chargers and accessories.',
  },
]

const popularModels = iphoneModels.slice(0, 6)

export function Homepage() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')

  const startQuote = () => navigate('/quote/select-iphone')

  return (
    <CustomerLayout>
      {/* Hero */}
      <Box bg="white" pt={{ base: 8, md: 14 }} pb={{ base: 10, md: 16 }} px={{ base: 4, md: 8 }}>
        <Box maxW="1200px" mx="auto" textAlign="center">
          <Text
            as="h1"
            fontSize={{ base: '3xl', md: '5xl' }}
            fontWeight="bold"
            lineHeight="1.15"
            color="secondary"
            letterSpacing="-0.02em"
            mb={4}
          >
            Sell Your iPhone for Cash
          </Text>
          <Text fontSize={{ base: 'md', md: 'xl' }} color="muted" maxW="2xl" mx="auto" mb={8} lineHeight="tall">
            Get an instant price, send your device for free, and receive fast bank payment after inspection.
          </Text>

          <Flex justify="center" gap={4} mb={10} flexWrap="wrap">
            <Button size="lg" onClick={startQuote}>
              Start Selling
            </Button>
            <Button variant="secondary" size="lg" onClick={() => navigate('/how-it-works')}>
              How It Works
            </Button>
          </Flex>

          <Box maxW="640px" mx="auto" mb={4}>
            <SellSearchField
              size="lg"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onFind={startQuote}
              onKeyDown={(e) => e.key === 'Enter' && startQuote()}
            />
          </Box>
          <Text fontSize="sm" color="muted">
            e.g. iPhone 16 Pro, iPhone 15, iPhone 14
          </Text>
        </Box>
      </Box>

      <TrustBadgeStrip />

      {/* Popular iPhones */}
      <Box py={{ base: 12, md: 16 }} px={{ base: 4, md: 8 }} bg="surface.low">
        <Box maxW="1200px" mx="auto">
          <Text as="h2" fontSize={{ base: '2xl', md: '3xl' }} fontWeight="bold" color="secondary" textAlign="center" mb={2}>
            Popular iPhones
          </Text>
          <Text fontSize="md" color="muted" textAlign="center" mb={10}>
            Select your model to get an instant valuation
          </Text>
          <Grid templateColumns={{ base: 'repeat(2, 1fr)', sm: 'repeat(3, 1fr)', lg: 'repeat(6, 1fr)' }} gap={4}>
            {popularModels.map((model) => (
              <ProductSellCard
                key={model.id}
                name={model.name}
                image={model.image}
                onSell={() => {
                  navigate('/quote/select-iphone')
                }}
              />
            ))}
          </Grid>
          <Flex justify="center" mt={8}>
            <Button variant="outline" onClick={startQuote}>
              View All iPhone Models
            </Button>
          </Flex>
        </Box>
      </Box>

      {/* Reviews */}
      <Box id="reviews" py={{ base: 12, md: 16 }} px={{ base: 4, md: 8 }} bg="white">
        <Box maxW="1200px" mx="auto">
          <Flex direction="column" align="center" mb={10}>
            <Flex align="center" gap={2} mb={3}>
              <Icon name="star" size={24} color="#00b67a" filled />
              <Text fontWeight="bold" fontSize="lg" color="secondary">
                Rated Excellent on Trustpilot
              </Text>
            </Flex>
            <Text fontSize="md" color="muted">
              Join thousands of happy customers who sold their iPhones with iBack UK
            </Text>
          </Flex>
          <Flex gap={4} overflowX="auto" pb={4} css={{ '&::-webkit-scrollbar': { height: '6px' } }}>
            {reviews.map((r) => (
              <ReviewCard key={r.name} {...r} />
            ))}
          </Flex>
        </Box>
      </Box>

      {/* How it works */}
      <Box id="how-it-works" py={{ base: 12, md: 16 }} px={{ base: 4, md: 8 }} bg="surface.container">
        <Box maxW="1200px" mx="auto">
          <Text as="h2" fontSize={{ base: '2xl', md: '3xl' }} fontWeight="bold" color="secondary" textAlign="center" mb={2}>
            How it works
          </Text>
          <Text fontSize="md" color="muted" textAlign="center" mb={12}>
            Four simple steps to turn your old iPhone into cash
          </Text>
          <Grid templateColumns={{ base: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' }} gap={6}>
            {steps.map((step, i) => (
              <Flex
                key={step.title}
                direction="column"
                align="center"
                textAlign="center"
                bg="white"
                borderRadius="md"
                p={6}
                border="1px solid"
                borderColor="border"
              >
                <Flex w={14} h={14} borderRadius="full" bg="primary" align="center" justify="center" mb={4}>
                  <Icon name={step.icon} size={26} color="white" />
                </Flex>
                <Text fontWeight="bold" fontSize="sm" color="secondary" mb={1}>
                  Step {i + 1}
                </Text>
                <Text fontWeight="semibold" fontSize="md" color="fg" mb={2}>
                  {step.title}
                </Text>
                <Text fontSize="sm" color="muted" lineHeight="tall">
                  {step.desc}
                </Text>
              </Flex>
            ))}
          </Grid>
          <Flex justify="center" mt={10}>
            <Button size="lg" onClick={startQuote}>
              Start Selling Now
            </Button>
          </Flex>
        </Box>
      </Box>

      {/* Sustainability */}
      <Box py={{ base: 10, md: 14 }} px={{ base: 4, md: 8 }} bg="brand.50">
        <Flex maxW="800px" mx="auto" direction="column" align="center" textAlign="center" gap={4}>
          <Icon name="eco" size={40} color="var(--chakra-colors-primary)" />
          <Text as="h2" fontSize="xl" fontWeight="bold" color="secondary">
            Good for your pocket, good for the planet
          </Text>
          <Text fontSize="sm" color="muted" lineHeight="tall">
            Every device you sell with iBack UK is refurbished or responsibly recycled, keeping tech out of landfill and giving it a second life.
          </Text>
        </Flex>
      </Box>

      {/* FAQ preview */}
      <Box py={{ base: 12, md: 16 }} px={{ base: 4, md: 8 }} bg="white">
        <Box maxW="768px" mx="auto">
          <Text as="h2" fontSize="2xl" fontWeight="bold" textAlign="center" mb={2} color="secondary">
            Frequently Asked Questions
          </Text>
          <Text fontSize="sm" color="muted" textAlign="center" mb={10}>
            {QUOTE_VALIDITY} · {PAYMENT_TEXT}
          </Text>
          <Flex direction="column" gap={4}>
            {homepageFaqs.map((faq) => (
              <Box key={faq.q} border="1px solid" borderColor="border" borderRadius="md" p={5} bg="surface.low">
                <Text fontWeight="semibold" fontSize="md" mb={2} color="secondary">
                  {faq.q}
                </Text>
                <Text fontSize="sm" color="muted" lineHeight="tall">
                  {faq.a}
                </Text>
              </Box>
            ))}
          </Flex>
          <Flex justify="center" mt={8}>
            <Button variant="outline" onClick={() => navigate('/faq')}>
              View All FAQs
            </Button>
          </Flex>
        </Box>
      </Box>
    </CustomerLayout>
  )
}
