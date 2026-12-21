type BaseOrderItem = {
  id: number
  clientName: string
  quantity: number
  unit: string
}

export type MatchedOrderItem = BaseOrderItem & {
  status: 'matched'
  supplierName: string
  supplierSku: string
  unitPriceKopecks: number
  lineTotalKopecks: number
  shippingEta: string
}

export type PendingOrderItem = BaseOrderItem & {
  status: 'pending'
  supplierName: null
  supplierSku: null
  unitPriceKopecks: null
  lineTotalKopecks: null
  shippingEta: null
}

export type OrderItem = MatchedOrderItem | PendingOrderItem

export type Order = {
  number: string
  paymentStatus: 'unpaid' | 'paid'
  totalKopecks: number
  payer: {
    name: string
    inn: string
    kpp: string
    address: string
    email: string
  }
  invoice: {
    number: string
    filename: string
    url: string
  }
  items: OrderItem[]
}
