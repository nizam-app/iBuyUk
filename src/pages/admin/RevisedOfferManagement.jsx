import { Flex, Text } from '@chakra-ui/react'
import { Link } from 'react-router-dom'
import { AdminLayout } from '../../components/templates/AdminLayout'
import { DataTable, DataTableRow, DataTableCell } from '../../components/molecules/DataTable'
import { StatusBadge } from '../../components/molecules/StatusBadge'
import { Button } from '../../components/atoms/Button'
import { revisedOffers } from '../../data/mockData'

const columns = [
  { key: 'id', label: 'Offer ID' },
  { key: 'order', label: 'Order' },
  { key: 'customer', label: 'Customer' },
  { key: 'device', label: 'Device' },
  { key: 'original', label: 'Original' },
  { key: 'revised', label: 'Revised' },
  { key: 'status', label: 'Status' },
  { key: 'actions', label: 'Actions' },
]

export function RevisedOfferManagement() {
  return (
    <AdminLayout title="Revised Offer Management" subtitle="Manage revised offers sent to customers">
      <DataTable columns={columns}>
        {revisedOffers.map((o) => (
          <DataTableRow key={o.id}>
            <DataTableCell fontWeight="medium">{o.id}</DataTableCell>
            <DataTableCell color="primary" fontWeight="semibold">{o.orderId}</DataTableCell>
            <DataTableCell>{o.customer}</DataTableCell>
            <DataTableCell>{o.device}</DataTableCell>
            <DataTableCell textDecoration="line-through" color="muted">£{o.originalQuote}</DataTableCell>
            <DataTableCell fontWeight="bold">£{o.revisedQuote}</DataTableCell>
            <DataTableCell><StatusBadge status={o.status} /></DataTableCell>
            <DataTableCell>
              <Link to={`/admin/revised-offers/${o.id}`}>
                <Button variant="outline" size="sm">View</Button>
              </Link>
            </DataTableCell>
          </DataTableRow>
        ))}
      </DataTable>
    </AdminLayout>
  )
}
