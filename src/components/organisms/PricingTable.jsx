import { Flex, Text } from '@chakra-ui/react'
import { DataTable, DataTableRow, DataTableCell } from '../molecules/DataTable'
import { StatusBadge } from '../molecules/StatusBadge'
import { Button } from '../atoms/Button'
import { Icon } from '../atoms/Icon'

const columns = [
  { key: 'model', label: 'Model' },
  { key: 'storage', label: 'Storage' },
  { key: 'excellent', label: 'Excellent' },
  { key: 'fair', label: 'Fair' },
  { key: 'poor', label: 'Poor' },
  { key: 'status', label: 'Status' },
  { key: 'actions', label: 'Actions' },
]

export function PricingTable({ rules, onEdit, onDelete }) {
  return (
    <DataTable columns={columns}>
      {rules.map((rule) => (
        <DataTableRow key={rule.id}>
          <DataTableCell>
            <Text fontWeight="medium">{rule.model}</Text>
          </DataTableCell>
          <DataTableCell>{rule.storage}</DataTableCell>
          <DataTableCell>£{rule.excellent}</DataTableCell>
          <DataTableCell>£{rule.fair}</DataTableCell>
          <DataTableCell>£{rule.poor}</DataTableCell>
          <DataTableCell>
            <StatusBadge status={rule.active ? 'active' : 'inactive'} />
          </DataTableCell>
          <DataTableCell>
            <Flex gap={2}>
              <Button variant="ghost" size="sm" onClick={() => onEdit?.(rule)}>
                <Icon name="edit" size={18} />
              </Button>
              <Button variant="ghost" size="sm" onClick={() => onDelete?.(rule)}>
                <Icon name="delete" size={18} />
              </Button>
            </Flex>
          </DataTableCell>
        </DataTableRow>
      ))}
    </DataTable>
  )
}
