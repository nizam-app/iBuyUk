import { Box } from '@chakra-ui/react'
import { Accordion } from '@chakra-ui/react'
import { CustomerLayout } from '../../components/templates/CustomerLayout'
import { PageHero } from '../../components/molecules/PageHero'
import { TrustBadgeStrip } from '../../components/molecules/TrustBadgeStrip'
import { faqItems } from '../../data/mockData'

export function Faq() {
  return (
    <CustomerLayout>
      <PageHero title="Help & FAQs" subtitle="Everything you need to know about selling your iPhone with iBack UK" />
      <TrustBadgeStrip />
      <Box maxW="800px" mx="auto" px={{ base: 4, md: 8 }} py={12}>
        <Accordion.Root collapsible multiple>
          {faqItems.map((item, i) => (
            <Accordion.Item key={i} value={String(i)} borderBottom="1px solid" borderColor="border">
              <Accordion.ItemTrigger py={4} fontWeight="semibold" color="secondary" _hover={{ color: 'primary' }}>
                {item.q}
                <Accordion.ItemIndicator />
              </Accordion.ItemTrigger>
              <Accordion.ItemContent pb={4}>
                <Accordion.ItemBody color="muted" fontSize="sm" lineHeight="tall">
                  {item.a}
                </Accordion.ItemBody>
              </Accordion.ItemContent>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </Box>
    </CustomerLayout>
  )
}
