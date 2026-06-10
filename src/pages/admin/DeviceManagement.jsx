import { useState } from 'react'
import { Flex } from '@chakra-ui/react'
import { AdminLayout } from '../../components/templates/AdminLayout'
import { DeviceTable } from '../../components/organisms/DeviceTable'
import { Button } from '../../components/atoms/Button'
import { Icon } from '../../components/atoms/Icon'
import { AddDeviceModal } from '../../components/modals/AddDeviceModal'
import { EditDeviceModal } from '../../components/modals/EditDeviceModal'
import { DeleteDeviceModal } from '../../components/modals/DeleteDeviceModal'
import { devices as initialDevices } from '../../data/mockData'

export function DeviceManagement() {
  const [devices] = useState(initialDevices)
  const [addOpen, setAddOpen] = useState(false)
  const [editOpen, setEditOpen] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [selected, setSelected] = useState(null)

  return (
    <AdminLayout title="Device Management" subtitle="Manage iPhone models available for buyback">
      <Flex justify="flex-end" mb={6}>
        <Button onClick={() => setAddOpen(true)}><Icon name="add" size={18} /> Add Device</Button>
      </Flex>
      <DeviceTable
        devices={devices}
        onEdit={(d) => { setSelected(d); setEditOpen(true) }}
        onDelete={(d) => { setSelected(d); setDeleteOpen(true) }}
      />
      <AddDeviceModal open={addOpen} onOpenChange={setAddOpen} />
      <EditDeviceModal open={editOpen} onOpenChange={setEditOpen} device={selected} />
      <DeleteDeviceModal open={deleteOpen} onOpenChange={setDeleteOpen} device={selected} />
    </AdminLayout>
  )
}
