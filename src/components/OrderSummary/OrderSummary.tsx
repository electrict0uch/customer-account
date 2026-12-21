import { AlertTriangle } from 'lucide-react'
import { formatMoney } from '../../lib/order'
import styles from './OrderSummary.module.css'

type Props = { matchedCount: number; total: number }

export function OrderSummary({ matchedCount, total }: Props) {
  return (
    <section className={`card ${styles.root}`} aria-labelledby="sum-title">
      <h2 id="sum-title">Сумма заявки</h2>
      <div className={styles.amount}>{matchedCount ? formatMoney(total) : '—'}</div>
      <p>{matchedCount ? `По ${matchedCount} подобранным позициям` : 'Позиции ещё не оценены'}</p>
      <div className={styles.warning}>
        <AlertTriangle size={18} aria-hidden="true" />
        <span>Предварительная стоимость</span>
      </div>
    </section>
  )
}
