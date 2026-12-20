import type { Order, OrderItem } from '../types'

const moneyFormatter = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
})
const quantityFormatter = new Intl.NumberFormat('ru-RU')

export function formatMoney(kopecks: number): string {
  return moneyFormatter.format(kopecks / 100)
}

export function formatQuantity(quantity: number): string {
  return quantityFormatter.format(quantity)
}

export function getMatchedItems(order: Order, showOffers: boolean): OrderItem[] {
  return showOffers ? order.items.filter((item) => item.status === 'matched') : []
}

export function getTotal(items: OrderItem[]): number {
  return items.reduce((sum, item) => sum + (item.lineTotalKopecks ?? 0), 0)
}
