import { formatMoney } from '../../lib/order'
import type { StageView } from '../../lib/stages'
import type { OrderItem } from '../../types'
import { OrderItemRow } from './OrderItemRow'
import styles from './OrderItems.module.css'

type Props = {
  items: OrderItem[]
  matchedCount: number
  total: number
  view: StageView
}

export function OrderItems({ items, matchedCount, total, view }: Props) {
  return (
    <section className={`card ${styles.root}`} aria-labelledby="items-title">
      <div className={styles.heading}>
        <h2 id="items-title">Товарные позиции</h2>
        <span>{matchedCount} из {items.length} подобрано</span>
      </div>
      <div className={styles.progressTrack} role="progressbar" aria-label="Подобрано позиций"
        aria-valuenow={matchedCount} aria-valuemin={0} aria-valuemax={items.length}>
        <span style={{ width: `${(matchedCount / items.length) * 100}%` }} />
      </div>
      <div className={styles.tableWrap}>
        <table className={styles.table} role="table">
          <thead role="rowgroup"><tr role="row"><th scope="col" role="columnheader">№</th><th scope="col" role="columnheader">Позиция заявки / предложенный товар</th><th scope="col" role="columnheader">Кол-во</th><th scope="col" role="columnheader">Цена</th><th scope="col" role="columnheader">Сумма</th><th scope="col" role="columnheader">Отгрузка</th></tr></thead>
          <tbody role="rowgroup">{items.map((item) => <OrderItemRow key={item.id} item={item} showOffer={view.showOffers}
            pendingLabel={view.pendingLabel} pendingShippingLabel={view.pendingShippingLabel} />)}</tbody>
        </table>
      </div>
      <div className={styles.footer}>
        <div>
          <strong>{view.totalLabel}</strong>
          <p>{view.totalNote}</p>
        </div>
        <strong className={styles.total}>{matchedCount ? formatMoney(total) : '—'}</strong>
      </div>
    </section>
  )
}
