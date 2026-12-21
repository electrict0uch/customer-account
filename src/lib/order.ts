import type { MatchedOrderItem, Order } from '../types'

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

export function getMatchedItems(order: Order): MatchedOrderItem[] {
  return order.items.filter((item): item is MatchedOrderItem => item.status === 'matched')
}

export function getTotal(items: MatchedOrderItem[]): number {
  return items.reduce((sum, item) => sum + item.lineTotalKopecks, 0)
}
