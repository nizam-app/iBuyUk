import { Badge } from '../atoms/Badge'

const statusMap = {
  submitted: { label: 'Submitted', variant: 'info' },
  label_sent: { label: 'Label Sent', variant: 'info' },
  shipped: { label: 'Shipped', variant: 'warning' },
  received: { label: 'Received', variant: 'warning' },
  inspected: { label: 'Inspected', variant: 'primary' },
  paid: { label: 'Paid', variant: 'success' },
  pending: { label: 'Pending', variant: 'warning' },
  completed: { label: 'Completed', variant: 'success' },
  processing: { label: 'Processing', variant: 'info' },
  accepted: { label: 'Accepted', variant: 'success' },
  return_requested: { label: 'Return Requested', variant: 'error' },
  active: { label: 'Active', variant: 'success' },
  inactive: { label: 'Inactive', variant: 'neutral' },
}

export function StatusBadge({ status }) {
  const config = statusMap[status] || { label: status, variant: 'neutral' }
  return <Badge variant={config.variant}>{config.label}</Badge>
}
