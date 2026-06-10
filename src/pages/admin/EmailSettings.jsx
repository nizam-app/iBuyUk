import { useState } from 'react'
import { Flex, Text } from '@chakra-ui/react'
import { AdminLayout } from '../../components/templates/AdminLayout'
import { DataTable, DataTableRow, DataTableCell } from '../../components/molecules/DataTable'
import { StatusBadge } from '../../components/molecules/StatusBadge'
import { Button } from '../../components/atoms/Button'
import { Icon } from '../../components/atoms/Icon'
import { EmailPreviewModal } from '../../components/modals/EmailPreviewModal'
import { emailTemplates } from '../../data/mockData'

const columns = [
  { key: 'name', label: 'Template' },
  { key: 'subject', label: 'Subject' },
  { key: 'trigger', label: 'Trigger' },
  { key: 'status', label: 'Status' },
  { key: 'actions', label: 'Actions' },
]

export function EmailSettings() {
  const [previewOpen, setPreviewOpen] = useState(false)
  const [selected, setSelected] = useState(null)

  return (
    <AdminLayout title="Email Template Settings" subtitle="Configure automated email notifications">
      <DataTable columns={columns}>
        {emailTemplates.map((t) => (
          <DataTableRow key={t.id}>
            <DataTableCell fontWeight="medium">{t.name}</DataTableCell>
            <DataTableCell>{t.subject}</DataTableCell>
            <DataTableCell>{t.trigger}</DataTableCell>
            <DataTableCell><StatusBadge status={t.active ? 'active' : 'inactive'} /></DataTableCell>
            <DataTableCell>
              <Flex gap={2}>
                <Button variant="ghost" size="sm" onClick={() => { setSelected(t); setPreviewOpen(true) }}>
                  <Icon name="visibility" size={18} />
                </Button>
                <Button variant="ghost" size="sm"><Icon name="edit" size={18} /></Button>
              </Flex>
            </DataTableCell>
          </DataTableRow>
        ))}
      </DataTable>
      <EmailPreviewModal open={previewOpen} onOpenChange={setPreviewOpen} template={selected} />
    </AdminLayout>
  )
}
