import { Flex, Text } from '@chakra-ui/react'
import { AdminLayout } from '../../components/templates/AdminLayout'
import { DataTable, DataTableRow, DataTableCell } from '../../components/molecules/DataTable'
import { StatusBadge } from '../../components/molecules/StatusBadge'
import { payouts } from '../../data/mockData'

const columns = [
  { key: 'id', label: 'Payout ID' },
  { key: 'order', label: 'Order' },
  { key: 'customer', label: 'Customer' },
  { key: 'amount', label: 'Amount' },
  { key: 'method', label: 'Method' },
  { key: 'status', label: 'Status' },
  { key: 'date', label: 'Date' },
]

export function PayoutManagement() {
  return (
    <AdminLayout title="Payout Management" subtitle="Track and manage customer payments">
      <DataTable columns={columns}>
        {payouts.map((p) => (
          <DataTableRow key={p.id}>
            <DataTableCell><Text fontWeight="medium">{p.id}</Text></DataTableCell>
            <DataTableCell color="primary" fontWeight="semibold">{p.orderId}</DataTableCell>
            <DataTableCell>{p.customer}</DataTableCell>
            <DataTableCell fontWeight="bold">£{p.amount}</DataTableCell>
            <DataTableCell>{p.method}</DataTableCell>
            <DataTableCell><StatusBadge status={p.status} /></DataTableCell>
            <DataTableCell>{p.date}</DataTableCell>
          </DataTableRow>
        ))}
      </DataTable>
    </AdminLayout>
  )
}
