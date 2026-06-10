import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { QuoteProvider } from './context/QuoteContext'
import { Homepage } from './pages/customer/Homepage'
import { SelectIphone } from './pages/customer/SelectIphone'
import { SelectStorage } from './pages/customer/SelectStorage'
import { SelectNetwork } from './pages/customer/SelectNetwork'
import { SelectLock } from './pages/customer/SelectLock'
import { SelectCondition } from './pages/customer/SelectCondition'
import { InstantQuote } from './pages/customer/InstantQuote'
import { Checkout } from './pages/customer/Checkout'
import { BankDetails } from './pages/customer/BankDetails'
import { OrderConfirmation } from './pages/customer/OrderConfirmation'
import { CustomerShippingLabel } from './pages/customer/CustomerShippingLabel'
import { TrackOrder } from './pages/customer/TrackOrder'
import { TrackOrderResult } from './pages/customer/TrackOrderResult'
import { CustomerRevisedOffer } from './pages/customer/CustomerRevisedOffer'
import { Faq } from './pages/customer/Faq'
import { HowItWorks } from './pages/customer/HowItWorks'
import { BuybackPolicy, Terms, PrivacyPolicy } from './pages/customer/PolicyPage'
import { AdminLogin } from './pages/admin/AdminLogin'
import { Dashboard } from './pages/admin/Dashboard'
import { OrderManagement } from './pages/admin/OrderManagement'
import { OrderDetails } from './pages/admin/OrderDetails'
import { DeviceManagement } from './pages/admin/DeviceManagement'
import { PricingMatrix } from './pages/admin/PricingMatrix'
import { PayoutManagement } from './pages/admin/PayoutManagement'
import { RevisedOfferManagement } from './pages/admin/RevisedOfferManagement'
import { RevisedOfferDetails } from './pages/admin/RevisedOfferDetails'
import { EmailSettings } from './pages/admin/EmailSettings'
import { ShippingSettings } from './pages/admin/ShippingSettings'
import { ShippingLabel } from './pages/admin/ShippingLabel'
import { SessionExpired } from './pages/shared/SessionExpired'
import { AccessRestricted } from './pages/shared/AccessRestricted'

export default function App() {
  return (
    <BrowserRouter>
      <QuoteProvider>
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/quote/select-iphone" element={<SelectIphone />} />
          <Route path="/quote/storage" element={<SelectStorage />} />
          <Route path="/quote/network" element={<SelectNetwork />} />
          <Route path="/quote/lock" element={<SelectLock />} />
          <Route path="/quote/condition" element={<SelectCondition />} />
          <Route path="/quote/instant-quote" element={<InstantQuote />} />
          <Route path="/quote/checkout" element={<Checkout />} />
          <Route path="/quote/bank-details" element={<BankDetails />} />
          <Route path="/quote/confirmation" element={<OrderConfirmation />} />
          <Route path="/order/:id/shipping-label" element={<CustomerShippingLabel />} />
          <Route path="/track-order" element={<TrackOrder />} />
          <Route path="/track-order/:id" element={<TrackOrderResult />} />
          <Route path="/revised-offer/:id" element={<CustomerRevisedOffer />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/buyback-policy" element={<BuybackPolicy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />

          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<Dashboard />} />
          <Route path="/admin/orders" element={<OrderManagement />} />
          <Route path="/admin/orders/:id" element={<OrderDetails />} />
          <Route path="/admin/devices" element={<DeviceManagement />} />
          <Route path="/admin/pricing" element={<PricingMatrix />} />
          <Route path="/admin/payouts" element={<PayoutManagement />} />
          <Route path="/admin/revised-offers" element={<RevisedOfferManagement />} />
          <Route path="/admin/revised-offers/:id" element={<RevisedOfferDetails />} />
          <Route path="/admin/settings/email" element={<EmailSettings />} />
          <Route path="/admin/settings/shipping" element={<ShippingSettings />} />
          <Route path="/admin/shipping-label" element={<ShippingLabel />} />
          <Route path="/admin/session-expired" element={<SessionExpired />} />
          <Route path="/admin/access-restricted" element={<AccessRestricted />} />

          <Route path="/admin" element={<Navigate to="/admin/login" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </QuoteProvider>
    </BrowserRouter>
  )
}
