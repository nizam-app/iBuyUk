import { Flex, Text, Link as ChakraLink } from '@chakra-ui/react'
import { Link } from 'react-router-dom'
import { DataTable, DataTableRow, DataTableCell } from '../molecules/DataTable'
import { StatusBadge } from '../molecules/StatusBadge'
import { Button } from '../atoms/Button'

const columns = [
  { key: 'id', label: 'Order ID' },
  { key: 'customer', label: 'Customer' },
  { key: 'device', label: 'Device' },
  { key: 'quote', label: 'Quote' },
  { key: 'status', label: 'Status' },
  { key: 'date', label: 'Date' },
  { key: 'actions', label: 'Actions' },
]

export function OrdersTable({ orders, basePath = '/admin/orders' }) {
  return (
    <DataTable columns={columns}>
      {orders.map((order) => (
        <DataTableRow key={order.id}>
          <DataTableCell>
            <Text fontWeight="semibold" color="primary">
              {order.id}
            </Text>
          </DataTableCell>
          <DataTableCell>
            <Text fontWeight="medium">{order.customer}</Text>
            <Text fontSize="xs" color="muted">
              {order.email}
            </Text>
          </DataTableCell>
          <DataTableCell>
            {order.device} · {order.storage}
          </DataTableCell>
          <DataTableCell fontWeight="semibold">£{order.quote}</DataTableCell>
          <DataTableCell>
            <StatusBadge status={order.status} />
          </DataTableCell>
          <DataTableCell>{order.date}</DataTableCell>
          <DataTableCell>
            <ChakraLink asChild>
              <Link to={`${basePath}/${order.id}`}>
                <Button variant="outline" size="sm">
                  View
                </Button>
              </Link>
            </ChakraLink>
          </DataTableCell>
        </DataTableRow>
      ))}
    </DataTable>
  )
}
