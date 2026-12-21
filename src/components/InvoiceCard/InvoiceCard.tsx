import { CheckCircle2, Download, FileText, LockKeyhole } from 'lucide-react'
import type { Order } from '../../types'
import styles from './InvoiceCard.module.css'

type Props = {
  invoice: Order['invoice']
  available: boolean
  paid: boolean
  onTogglePaid: () => void
}

export function InvoiceCard({ invoice, available, paid, onTogglePaid }: Props) {
  const invoiceHref = `${import.meta.env.BASE_URL}${invoice.url.replace(/^\//, '')}`

  return (
    <section className={`card ${styles.root}`} aria-labelledby="invoice-title">
      <h2 id="invoice-title">Счёт на оплату</h2>
      <div className={styles.status}>
        <FileText size={28} aria-hidden="true" />
        <span className={available ? styles.ready : styles.waiting}>
          {available ? `№ ${invoice.number}` : 'Счёт не выставлен'}
        </span>
      </div>
      {available ? (
        <a className={styles.downloadButton} href={invoiceHref} download={invoice.filename}>
          <Download size={18} aria-hidden="true" /> Скачать счёт PDF
        </a>
      ) : (
        <button className={styles.disabledButton} type="button" disabled>
          <LockKeyhole size={18} aria-hidden="true" /> Скачать счёт PDF
        </button>
      )}
      <p>{available ? 'Учебный счёт. Не для реальных платежей.' : 'Будет доступен после выставления'}</p>
      {available && (
        <div className={styles.paymentBlock}>
          <span>Статус оплаты</span>
          <strong className={paid ? styles.paid : styles.unpaid}>
            {paid ? <CheckCircle2 size={16} aria-hidden="true" /> : null}
            {paid ? 'Оплачено' : 'Ожидает оплаты'}
          </strong>
          <button type="button" onClick={onTogglePaid}>
            {paid ? 'Показать без оплаты' : 'Показать оплату'} <span>· демо</span>
          </button>
        </div>
      )}
    </section>
  )
}
