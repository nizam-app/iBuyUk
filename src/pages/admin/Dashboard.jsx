import { Grid, Flex, Text, Box } from '@chakra-ui/react'
import { AdminLayout } from '../../components/templates/AdminLayout'
import { StatCard } from '../../components/molecules/StatCard'
import { Card } from '../../components/atoms/Card'
import { OrdersTable } from '../../components/organisms/OrdersTable'
import { dashboardStats, orders } from '../../data/mockData'

export function Dashboard() {
  return (
    <AdminLayout title="Dashboard" subtitle="Overview of your buyback operations">
      <Grid templateColumns={{ base: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' }} gap={6} mb={8}>
        <StatCard label="Total Orders" value={dashboardStats.totalOrders} icon="inventory_2" trend="+12% this month" />
        <StatCard label="Pending Inspection" value={dashboardStats.pendingInspection} icon="fact_check" color="orange" />
        <StatCard label="Total Payouts" value={`£${dashboardStats.totalPayouts.toLocaleString()}`} icon="payments" trend="+8% this month" />
        <StatCard label="Active Devices" value={dashboardStats.activeDevices} icon="devices_other" />
      </Grid>
      <Grid templateColumns={{ base: '1fr', lg: '2fr 1fr' }} gap={6} mb={8}>
        <Card>
          <Text fontWeight="bold" mb={4}>Recent Orders</Text>
          <OrdersTable orders={orders.slice(0, 4)} />
        </Card>
        <Card>
          <Text fontWeight="bold" mb={4}>Quick Stats</Text>
          <Flex direction="column" gap={4}>
            <Box p={3} bg="surface.low" borderRadius="lg">
              <Text fontSize="xs" color="muted">Orders This Week</Text>
              <Text fontSize="2xl" fontWeight="bold">{dashboardStats.ordersThisWeek}</Text>
            </Box>
            <Box p={3} bg="surface.low" borderRadius="lg">
              <Text fontSize="xs" color="muted">Average Quote</Text>
              <Text fontSize="2xl" fontWeight="bold">£{dashboardStats.avgQuote}</Text>
            </Box>
          </Flex>
        </Card>
      </Grid>
    </AdminLayout>
  )
}
