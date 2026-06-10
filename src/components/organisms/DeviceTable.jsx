import { Flex, Text, Image } from '@chakra-ui/react'
import { DataTable, DataTableRow, DataTableCell } from '../molecules/DataTable'
import { StatusBadge } from '../molecules/StatusBadge'
import { Button } from '../atoms/Button'
import { Icon } from '../atoms/Icon'

const columns = [
  { key: 'device', label: 'Device' },
  { key: 'category', label: 'Category' },
  { key: 'storage', label: 'Storage Options' },
  { key: 'status', label: 'Status' },
  { key: 'actions', label: 'Actions' },
]

export function DeviceTable({ devices, onEdit, onDelete }) {
  return (
    <DataTable columns={columns}>
      {devices.map((device) => (
        <DataTableRow key={device.id}>
          <DataTableCell>
            <Flex align="center" gap={3}>
              <Image src={device.image} alt={device.name} w={10} h={10} borderRadius="md" objectFit="cover" />
              <Text fontWeight="medium">{device.name}</Text>
            </Flex>
          </DataTableCell>
          <DataTableCell>{device.category}</DataTableCell>
          <DataTableCell>{device.storage.join(', ')}</DataTableCell>
          <DataTableCell>
            <StatusBadge status={device.active ? 'active' : 'inactive'} />
          </DataTableCell>
          <DataTableCell>
            <Flex gap={2}>
              <Button variant="ghost" size="sm" onClick={() => onEdit?.(device)}>
                <Icon name="edit" size={18} />
              </Button>
              <Button variant="ghost" size="sm" onClick={() => onDelete?.(device)}>
                <Icon name="delete" size={18} />
              </Button>
            </Flex>
          </DataTableCell>
        </DataTableRow>
      ))}
    </DataTable>
  )
}
