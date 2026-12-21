import type { Order } from '../../types'
import styles from './PayerCard.module.css'

type Props = { payer: Order['payer'] }

export function PayerCard({ payer }: Props) {
  return (
    <section className={`card ${styles.root}`} aria-labelledby="payer-title">
      <h2 id="payer-title">Покупатель и плательщик</h2>
      <strong>{payer.name}</strong>
      <div className={styles.requisites}><span>ИНН {payer.inn}</span><span>КПП {payer.kpp}</span></div>
      <p>{payer.address}</p>
      <p className={styles.trainingNote}>Учебные реквизиты</p>
    </section>
  )
}
