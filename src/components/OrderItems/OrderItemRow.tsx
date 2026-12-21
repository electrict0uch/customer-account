import { PackageSearch } from 'lucide-react'
import { formatMoney, formatQuantity } from '../../lib/order'
import type { OrderItem } from '../../types'
import styles from './OrderItemRow.module.css'

type Props = {
  item: OrderItem
  showOffer: boolean
  pendingLabel: string
  pendingShippingLabel: string
}

export function OrderItemRow({ item, showOffer, pendingLabel, pendingShippingLabel }: Props) {
  const matched = showOffer && item.status === 'matched'

  return (
    <tr role="row" className={matched ? styles.row : `${styles.row} ${styles.pendingRow}`}>
      <td role="cell" className={styles.numberCell}>{item.id}</td>
      <td role="cell" className={styles.productCell}>
        <span className={styles.requestedLabel}>В заявке</span>
        <span className={styles.requestedName}>{item.clientName}</span>
        {matched ? (
          <>
            <span className={styles.offerLabel}>Предлагаем</span>
            <strong className={styles.offeredName}>{item.supplierName}</strong>
            <span className={styles.sku}>Артикул {item.supplierSku}</span>
          </>
        ) : (
          <span className={styles.pendingText}>
            <PackageSearch size={16} aria-hidden="true" />
            {pendingLabel}
          </span>
        )}
      </td>
      <td role="cell" className={styles.quantityCell} data-label="Количество">{formatQuantity(item.quantity)} {item.unit}</td>
      <td role="cell" className={styles.numericCell} data-label="Цена">
        {matched ? formatMoney(item.unitPriceKopecks) : '—'}
      </td>
      <td role="cell" className={`${styles.numericCell} ${styles.lineTotal}`} data-label="Сумма">
        {matched ? formatMoney(item.lineTotalKopecks) : '—'}
      </td>
      <td role="cell" className={styles.etaCell} data-label="Отгрузка">{matched ? item.shippingEta : pendingShippingLabel}</td>
    </tr>
  )
}
