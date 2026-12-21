import { AlertTriangle, Info } from 'lucide-react'
import { formatMoney } from '../../lib/order'
import type { StageView } from '../../lib/stages'
import styles from './OrderSummary.module.css'

type Props = { matchedCount: number; total: number; view: StageView }

export function OrderSummary({ matchedCount, total, view }: Props) {
  return (
    <section className={`card ${styles.root}`} aria-labelledby="sum-title">
      <h2 id="sum-title">Сумма заявки</h2>
      <div className={styles.amount}>{matchedCount ? formatMoney(total) : '—'}</div>
      <p>{matchedCount ? `По ${matchedCount} подобранным позициям` : 'Позиции ещё не оценены'}</p>
      {view.summaryLabel && (
        <div className={view.invoiceAvailable ? styles.confirmed : styles.warning}>
          {view.invoiceAvailable ? <Info size={18} aria-hidden="true" /> : <AlertTriangle size={18} aria-hidden="true" />}
          <span>{view.summaryLabel}</span>
        </div>
      )}
    </section>
  )
}
