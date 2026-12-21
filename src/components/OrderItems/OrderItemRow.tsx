import { PackageSearch } from 'lucide-react'
import { formatMoney, formatQuantity } from '../../lib/order'
import type { OrderItem } from '../../types'
import styles from './OrderItemRow.module.css'

type Props = {
  item: OrderItem
  showOffer: boolean
  pendingLabel: string
}

export function OrderItemRow({ item, showOffer, pendingLabel }: Props) {
  const matched = showOffer && item.status === 'matched'

  return (
    <tr className={matched ? styles.row : `${styles.row} ${styles.pendingRow}`}>
      <td className={styles.numberCell}>{item.id}</td>
      <td className={styles.productCell}>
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
      <td className={styles.quantityCell} data-label="Количество">{formatQuantity(item.quantity)} {item.unit}</td>
      <td className={styles.numericCell} data-label="Цена">
        {matched && item.unitPriceKopecks !== null ? formatMoney(item.unitPriceKopecks) : '—'}
      </td>
      <td className={`${styles.numericCell} ${styles.lineTotal}`} data-label="Сумма">
        {matched && item.lineTotalKopecks !== null ? formatMoney(item.lineTotalKopecks) : '—'}
      </td>
      <td className={styles.etaCell} data-label="Отгрузка">{matched ? item.shippingEta : 'Уточняется'}</td>
    </tr>
  )
}
