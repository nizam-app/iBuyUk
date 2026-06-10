import { useState } from 'react'
import { Flex } from '@chakra-ui/react'
import { AdminLayout } from '../../components/templates/AdminLayout'
import { PricingTable } from '../../components/organisms/PricingTable'
import { Button } from '../../components/atoms/Button'
import { Icon } from '../../components/atoms/Icon'
import { AddPricingRuleModal } from '../../components/modals/AddPricingRuleModal'
import { EditPricingRuleModal } from '../../components/modals/EditPricingRuleModal'
import { BulkPricingUpdateModal } from '../../components/modals/BulkPricingUpdateModal'
import { ImportCsvModal } from '../../components/modals/ImportCsvModal'
import { pricingRules as initialRules } from '../../data/mockData'

export function PricingMatrix() {
  const [rules] = useState(initialRules)
  const [addOpen, setAddOpen] = useState(false)
  const [editOpen, setEditOpen] = useState(false)
  const [bulkOpen, setBulkOpen] = useState(false)
  const [importOpen, setImportOpen] = useState(false)
  const [selected, setSelected] = useState(null)

  return (
    <AdminLayout title="Pricing Matrix" subtitle="Manage buyback prices by model, storage, and condition">
      <Flex gap={3} mb={6} flexWrap="wrap">
        <Button onClick={() => setAddOpen(true)}><Icon name="add" size={18} /> Add Rule</Button>
        <Button variant="outline" onClick={() => setBulkOpen(true)}><Icon name="tune" size={18} /> Bulk Update</Button>
        <Button variant="outline" onClick={() => setImportOpen(true)}><Icon name="upload" size={18} /> Import CSV</Button>
      </Flex>
      <PricingTable
        rules={rules}
        onEdit={(r) => { setSelected(r); setEditOpen(true) }}
        onDelete={() => {}}
      />
      <AddPricingRuleModal open={addOpen} onOpenChange={setAddOpen} />
      <EditPricingRuleModal open={editOpen} onOpenChange={setEditOpen} rule={selected} />
      <BulkPricingUpdateModal open={bulkOpen} onOpenChange={setBulkOpen} />
      <ImportCsvModal open={importOpen} onOpenChange={setImportOpen} />
    </AdminLayout>
  )
}
