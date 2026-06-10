import { useState } from 'react'
import { Flex } from '@chakra-ui/react'
import { AdminLayout } from '../../components/templates/AdminLayout'
import { OrdersTable } from '../../components/organisms/OrdersTable'
import { SearchField } from '../../components/molecules/SearchField'
import { orders } from '../../data/mockData'

export function OrderManagement() {
  const [search, setSearch] = useState('')
  const filtered = orders.filter((o) =>
    o.id.toLowerCase().includes(search.toLowerCase()) ||
    o.customer.toLowerCase().includes(search.toLowerCase()) ||
    o.device.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <AdminLayout title="Order Management" subtitle="View and manage all buyback orders">
      <Flex mb={6} maxW="400px">
        <SearchField placeholder="Search orders..." value={search} onChange={(e) => setSearch(e.target.value)} />
      </Flex>
      <OrdersTable orders={filtered} />
    </AdminLayout>
  )
}
