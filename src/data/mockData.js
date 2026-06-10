export const QUOTE_VALIDITY = 'Quote valid for 48 hours'
export const PAYMENT_TEXT = 'Paid within 24 hours after inspection approval'
export const CONDITIONS = ['Excellent', 'Fair', 'Poor']

export const iphoneModels = [
  { id: 'iphone-16-pro-max', name: 'iPhone 16 Pro Max', image: '/images/iphones/iphone-titanium.svg', basePrice: 720 },
  { id: 'iphone-16-pro', name: 'iPhone 16 Pro', image: '/images/iphones/iphone-titanium.svg', basePrice: 650 },
  { id: 'iphone-16', name: 'iPhone 16', image: '/images/iphones/iphone-blue.svg', basePrice: 520 },
  { id: 'iphone-15-pro-max', name: 'iPhone 15 Pro Max', image: '/images/iphones/iphone-titanium.svg', basePrice: 580 },
  { id: 'iphone-15-pro', name: 'iPhone 15 Pro', image: '/images/iphones/iphone-titanium.svg', basePrice: 510 },
  { id: 'iphone-15', name: 'iPhone 15', image: '/images/iphones/iphone-pink.svg', basePrice: 420 },
  { id: 'iphone-14-pro', name: 'iPhone 14 Pro', image: '/images/iphones/iphone-purple.svg', basePrice: 380 },
  { id: 'iphone-14', name: 'iPhone 14', image: '/images/iphones/iphone-blue.svg', basePrice: 310 },
  { id: 'iphone-13', name: 'iPhone 13', image: '/images/iphones/iphone-pink.svg', basePrice: 240 },
  { id: 'iphone-12', name: 'iPhone 12', image: '/images/iphones/iphone-green.svg', basePrice: 180 },
]

export const storageOptions = ['64GB', '128GB', '256GB', '512GB', '1TB']

export const networkOptions = [
  { id: 'unlocked', label: 'Unlocked', description: 'Works with any UK network' },
  { id: 'locked', label: 'Network Locked', description: 'Locked to a specific carrier' },
]

export const lockOptions = [
  { id: 'no-lock', label: 'No Activation Lock', description: 'Find My iPhone is turned off' },
  { id: 'activation-lock', label: 'Activation Lock On', description: 'Find My iPhone is enabled' },
]

export const conditionOptions = CONDITIONS.map((c) => ({
  id: c.toLowerCase(),
  label: c,
  description:
    c === 'Excellent'
      ? 'Like new, no scratches or damage'
      : c === 'Fair'
        ? 'Light wear, fully functional'
        : 'Visible damage but powers on',
  multiplier: c === 'Excellent' ? 1 : c === 'Fair' ? 0.85 : 0.65,
}))

export const pricingRules = [
  { id: 'pr-1', model: 'iPhone 16 Pro Max', storage: '256GB', excellent: 720, fair: 612, poor: 468, active: true },
  { id: 'pr-2', model: 'iPhone 16 Pro', storage: '256GB', excellent: 650, fair: 552, poor: 422, active: true },
  { id: 'pr-3', model: 'iPhone 15 Pro Max', storage: '256GB', excellent: 580, fair: 493, poor: 377, active: true },
  { id: 'pr-4', model: 'iPhone 15', storage: '128GB', excellent: 420, fair: 357, poor: 273, active: true },
  { id: 'pr-5', model: 'iPhone 14', storage: '128GB', excellent: 310, fair: 263, poor: 201, active: true },
  { id: 'pr-6', model: 'iPhone 13', storage: '128GB', excellent: 240, fair: 204, poor: 156, active: false },
]

export const devices = iphoneModels.map((m, i) => ({
  id: `dev-${i + 1}`,
  name: m.name,
  category: 'iPhone',
  storage: ['128GB', '256GB', '512GB'],
  active: i < 8,
  image: m.image,
}))

export const orders = [
  {
    id: 'BB-1024',
    customer: 'James Mitchell',
    email: 'james.mitchell@email.com',
    phone: '07700 900123',
    device: 'iPhone 15 Pro Max',
    storage: '256GB',
    condition: 'Excellent',
    network: 'Unlocked',
    lock: 'No Activation Lock',
    quote: 580,
    status: 'inspected',
    date: '2026-06-01',
    bankName: 'Barclays',
    accountHolder: 'James Mitchell',
    sortCode: '20-**-**',
    accountNumber: '****4521',
    address: '42 Baker Street, London, W1U 3BW',
    timeline: ['submitted', 'label_sent', 'shipped', 'received', 'inspected'],
  },
  {
    id: 'BB-1023',
    customer: 'Sarah Chen',
    email: 'sarah.chen@email.com',
    phone: '07700 900456',
    device: 'iPhone 14',
    storage: '128GB',
    condition: 'Fair',
    network: 'Unlocked',
    lock: 'No Activation Lock',
    quote: 263,
    status: 'shipped',
    date: '2026-05-28',
    bankName: 'HSBC',
    accountHolder: 'Sarah Chen',
    sortCode: '40-**-**',
    accountNumber: '****7890',
    address: '15 Queen Street, Manchester, M2 5JB',
    timeline: ['submitted', 'label_sent', 'shipped'],
  },
  {
    id: 'BB-1022',
    customer: 'David Williams',
    email: 'david.w@email.com',
    phone: '07700 900789',
    device: 'iPhone 16 Pro',
    storage: '512GB',
    condition: 'Excellent',
    network: 'Unlocked',
    lock: 'No Activation Lock',
    quote: 650,
    status: 'paid',
    date: '2026-05-25',
    bankName: 'Lloyds',
    accountHolder: 'David Williams',
    sortCode: '30-**-**',
    accountNumber: '****3344',
    address: '8 Park Lane, Birmingham, B1 1AA',
    timeline: ['submitted', 'label_sent', 'shipped', 'received', 'inspected', 'paid'],
  },
  {
    id: 'BB-1021',
    customer: 'Emma Thompson',
    email: 'emma.t@email.com',
    phone: '07700 900321',
    device: 'iPhone 13',
    storage: '128GB',
    condition: 'Poor',
    network: 'Network Locked',
    lock: 'No Activation Lock',
    quote: 156,
    status: 'received',
    date: '2026-05-22',
    bankName: 'NatWest',
    accountHolder: 'Emma Thompson',
    sortCode: '60-**-**',
    accountNumber: '****6677',
    address: '22 High Street, Leeds, LS1 4AP',
    timeline: ['submitted', 'label_sent', 'shipped', 'received'],
  },
  {
    id: 'BB-1020',
    customer: 'Michael Brown',
    email: 'm.brown@email.com',
    phone: '07700 900654',
    device: 'iPhone 15',
    storage: '256GB',
    condition: 'Excellent',
    network: 'Unlocked',
    lock: 'No Activation Lock',
    quote: 420,
    status: 'label_sent',
    date: '2026-06-05',
    bankName: 'Santander',
    accountHolder: 'Michael Brown',
    sortCode: '09-**-**',
    accountNumber: '****8899',
    address: '3 Castle Street, Edinburgh, EH1 2NG',
    timeline: ['submitted', 'label_sent'],
  },
]

export const payouts = [
  { id: 'pay-1', orderId: 'BB-1022', customer: 'David Williams', amount: 650, status: 'completed', date: '2026-05-27', method: 'Bank Transfer' },
  { id: 'pay-2', orderId: 'BB-1018', customer: 'Lisa Adams', amount: 380, status: 'completed', date: '2026-05-20', method: 'Bank Transfer' },
  { id: 'pay-3', orderId: 'BB-1024', customer: 'James Mitchell', amount: 580, status: 'pending', date: '2026-06-08', method: 'Bank Transfer' },
  { id: 'pay-4', orderId: 'BB-1015', customer: 'Tom Harris', amount: 290, status: 'processing', date: '2026-06-07', method: 'Bank Transfer' },
]

export const revisedOffers = [
  {
    id: 'RO-001',
    orderId: 'BB-1019',
    customer: 'Anna Clarke',
    device: 'iPhone 14 Pro',
    originalQuote: 380,
    revisedQuote: 310,
    reason: 'Screen damage more severe than described',
    status: 'pending',
    date: '2026-06-03',
    condition: 'Fair',
  },
  {
    id: 'RO-002',
    orderId: 'BB-1017',
    customer: 'Robert Green',
    device: 'iPhone 15',
    originalQuote: 420,
    revisedQuote: 350,
    reason: 'Battery health below threshold',
    status: 'accepted',
    date: '2026-05-30',
    condition: 'Fair',
  },
  {
    id: 'RO-003',
    orderId: 'BB-1016',
    customer: 'Helen Price',
    device: 'iPhone 13',
    originalQuote: 240,
    revisedQuote: 180,
    reason: 'Water damage indicators triggered',
    status: 'return_requested',
    date: '2026-05-28',
    condition: 'Poor',
  },
]

export const shippingLabels = {
  'BB-1024': {
    ready: true,
    provider: 'Royal Mail',
    trackingNumber: 'RM123456789GB',
    service: 'Tracked 48',
    pdfUrl: '#',
  },
  'BB-1020': {
    ready: true,
    provider: 'Royal Mail',
    trackingNumber: 'RM987654321GB',
    service: 'Tracked 48',
    pdfUrl: '#',
  },
  'BB-1018': {
    ready: false,
    provider: 'Royal Mail',
    message: 'Label is being generated. Please check back shortly.',
  },
}

export const emailTemplates = [
  { id: 'et-1', name: 'Order Confirmation', subject: 'Your iBack UK order is confirmed', trigger: 'Order placed', active: true },
  { id: 'et-2', name: 'Shipping Label Ready', subject: 'Your free shipping label is ready', trigger: 'Label generated', active: true },
  { id: 'et-3', name: 'Device Received', subject: 'We have received your iPhone', trigger: 'Device received', active: true },
  { id: 'et-4', name: 'Inspection Complete', subject: 'Your device inspection is complete', trigger: 'Inspection done', active: true },
  { id: 'et-5', name: 'Payment Sent', subject: 'Your payment has been sent', trigger: 'Payment processed', active: true },
  { id: 'et-6', name: 'Revised Offer', subject: 'Updated offer for your iPhone', trigger: 'Revised offer', active: true },
]

export const timelineSteps = [
  { key: 'submitted', label: 'Submitted', icon: 'send' },
  { key: 'label_sent', label: 'Label Sent', icon: 'local_shipping' },
  { key: 'shipped', label: 'Shipped', icon: 'package_2' },
  { key: 'received', label: 'Received', icon: 'inventory' },
  { key: 'inspected', label: 'Inspected', icon: 'fact_check' },
  { key: 'paid', label: 'Paid', icon: 'payments' },
]

export const dashboardStats = {
  totalOrders: 156,
  pendingInspection: 12,
  totalPayouts: 42850,
  activeDevices: 10,
  ordersThisWeek: 23,
  avgQuote: 385,
}

export const faqItems = [
  { q: 'How does the iBack UK process work?', a: 'Get an instant quote online, send your iPhone using our free Royal Mail label, and receive payment within 24 hours after inspection approval.' },
  { q: 'Which iPhone models do you accept?', a: 'We currently accept iPhone 12 and newer models for our MVP launch.' },
  { q: 'How long is my quote valid?', a: QUOTE_VALIDITY },
  { q: 'When will I get paid?', a: PAYMENT_TEXT },
  { q: 'What if my device condition differs from my quote?', a: 'We may send a revised offer. You can accept it or request a free return of your device.' },
]

export function calculateQuote(modelId, storage, condition) {
  const model = iphoneModels.find((m) => m.id === modelId)
  if (!model) return 0
  const storageMultiplier = storage === '1TB' ? 1.15 : storage === '512GB' ? 1.1 : storage === '256GB' ? 1.05 : storage === '64GB' ? 0.9 : 1
  const cond = conditionOptions.find((c) => c.id === condition || c.label === condition)
  const condMultiplier = cond?.multiplier ?? 1
  return Math.round(model.basePrice * storageMultiplier * condMultiplier)
}

export function getOrderById(id) {
  return orders.find((o) => o.id === id)
}

export function getRevisedOfferById(id) {
  return revisedOffers.find((o) => o.id === id)
}
