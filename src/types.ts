export type OrderItem = {
  id: number
  clientName: string
  supplierName: string | null
  supplierSku: string | null
  quantity: number
  unit: string
  unitPriceKopecks: number | null
  lineTotalKopecks: number | null
  shippingEta: string | null
  status: 'matched' | 'pending'
}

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
