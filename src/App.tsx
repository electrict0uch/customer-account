import { useState } from 'react'
import orderJson from './data/order.json'
import { SiteHeader } from './components/SiteHeader/SiteHeader'
import { StatusTimeLine } from './components/StatusTimeLine/StatusTimeLine'
import { OrderItems } from './components/OrderItems/OrderItems'
import { OrderSummary } from './components/OrderSummary/OrderSummary'
import { PayerCard } from './components/PayerCard/PayerCard'
import { InvoiceCard } from './components/InvoiceCard/InvoiceCard'
import { getMatchedItems, getTotal } from './lib/order'
import { getStageView } from './lib/stages'
import type { Order } from './types'
import styles from './App.module.css'

const order = orderJson as Order

function App() {
  const [stageIndex, setStageIndex] = useState(1)
  const [paymentPaid, setPaymentPaid] = useState(order.paymentStatus === 'paid')
  const view = getStageView(stageIndex)
  const matchedItems = getMatchedItems(order, view.showOffers)
  const total = getTotal(matchedItems)
  const invoiceAvailable = stageIndex >= 3
  const paid = invoiceAvailable && paymentPaid

  function chooseStage(index: number) {
    setStageIndex(index)
    if (index < 3) setPaymentPaid(false)
  }

  return (
    <div className={styles.page}>
      <SiteHeader payerName={order.payer.name} />
      <main className={styles.container}>
        <nav className={styles.breadcrumbs} aria-label="Навигация">
          <span>Мои заявки</span><span className={styles.slash}>/</span><span>Заявка № {order.number}</span>
        </nav>
        <div className={styles.titleRow}>
          <h1>Заявка № {order.number}</h1>
          <span className={styles.statusBadge}>{view.title}</span>
        </div>

        <StatusTimeLine stageIndex={stageIndex} view={view} onSelectStage={chooseStage} />

        <div className={styles.contentGrid}>
          <OrderItems items={order.items} matchedCount={matchedItems.length} total={total} view={view} />
          <aside className={styles.sidebar} aria-label="Детали заявки">
            <OrderSummary matchedCount={matchedItems.length} total={total} />
            <PayerCard payer={order.payer} />
            <InvoiceCard invoice={order.invoice} available={invoiceAvailable} paid={paid}
              onTogglePaid={() => setPaymentPaid((current) => !current)} />
          </aside>
        </div>
        <footer className={styles.pageFooter}>Демонстрационный кабинет · Все данные и документы учебные</footer>
      </main>
    </div>
  )
}

export default App
