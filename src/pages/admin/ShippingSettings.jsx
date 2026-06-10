import { Grid, Flex, Text, Box } from '@chakra-ui/react'
import { AdminLayout } from '../../components/templates/AdminLayout'
import { Card } from '../../components/atoms/Card'
import { TextField } from '../../components/molecules/FormField'
import { Button } from '../../components/atoms/Button'
import { Icon } from '../../components/atoms/Icon'

export function ShippingSettings() {
  return (
    <AdminLayout title="Shipping Settings" subtitle="Royal Mail API configuration and shipping preferences">
      <Grid templateColumns={{ base: '1fr', lg: '1fr 1fr' }} gap={6}>
        <Card>
          <Flex align="center" gap={3} mb={6}>
            <Flex w={12} h={12} bg="red.50" borderRadius="lg" align="center" justify="center">
              <Icon name="local_post_office" color="#c8102e" />
            </Flex>
            <Box>
              <Text fontWeight="bold">Royal Mail API</Text>
              <Text fontSize="sm" color="muted">Primary shipping provider</Text>
            </Box>
          </Flex>
          <Flex direction="column" gap={4}>
            <TextField label="API Key" type="password" placeholder="••••••••••••" defaultValue="rm_live_xxxx" />
            <TextField label="Account Number" placeholder="12345678" defaultValue="12345678" />
            <TextField label="Default Service" defaultValue="Tracked 48" />
            <Button w="fit-content">Save API Settings</Button>
          </Flex>
        </Card>
        <Card>
          <Text fontWeight="bold" mb={4}>Shipping Preferences</Text>
          <Flex direction="column" gap={4}>
            <TextField label="Return Address Line 1" defaultValue="iBack UK Warehouse" />
            <TextField label="Return Address Line 2" defaultValue="Unit 4, Industrial Estate" />
            <TextField label="City" defaultValue="London" />
            <TextField label="Postcode" defaultValue="E1 6AN" />
            <TextField label="Manual PDF Fallback" defaultValue="Enabled" />
            <Button w="fit-content">Save Preferences</Button>
          </Flex>
        </Card>
      </Grid>
    </AdminLayout>
  )
}
