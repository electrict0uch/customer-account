import { Box, ChevronDown, UserRound } from 'lucide-react'
import styles from './SiteHeader.module.css'

type Props = { payerName: string }

export function SiteHeader({ payerName }: Props) {
  return (
    <header className={styles.root}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <Box size={31} strokeWidth={2.2} aria-hidden="true" />
          <span>Кабинет покупателя</span>
        </div>
        <div className={styles.account}>
          <span className={styles.avatar}><UserRound size={20} aria-hidden="true" /></span>
          <span className={styles.accountName}>{payerName}</span>
          <ChevronDown size={16} aria-hidden="true" />
        </div>
      </div>
    </header>
  )
}
