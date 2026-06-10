import { createContext, useContext, useState, useMemo } from 'react'
import { calculateQuote } from '../data/mockData'

const QuoteContext = createContext(null)

const initialState = {
  modelId: '',
  modelName: '',
  storage: '',
  network: '',
  lock: '',
  condition: '',
  quoteAmount: 0,
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  addressLine1: '',
  addressLine2: '',
  city: '',
  postcode: '',
  accountHolder: '',
  sortCode: '',
  accountNumber: '',
  orderId: '',
}

export function QuoteProvider({ children }) {
  const [quote, setQuote] = useState(initialState)

  const updateQuote = (updates) => setQuote((prev) => ({ ...prev, ...updates }))

  const resetQuote = () => setQuote(initialState)

  const computedQuote = useMemo(() => {
    if (quote.modelId && quote.storage && quote.condition) {
      return calculateQuote(quote.modelId, quote.storage, quote.condition)
    }
    return quote.quoteAmount
  }, [quote.modelId, quote.storage, quote.condition, quote.quoteAmount])

  const value = useMemo(
    () => ({
      quote: { ...quote, quoteAmount: computedQuote },
      updateQuote,
      resetQuote,
    }),
    [quote, computedQuote],
  )

  return <QuoteContext.Provider value={value}>{children}</QuoteContext.Provider>
}

export function useQuote() {
  const ctx = useContext(QuoteContext)
  if (!ctx) throw new Error('useQuote must be used within QuoteProvider')
  return ctx
}
