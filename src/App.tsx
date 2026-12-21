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
  const allMatchedItems = getMatchedItems(order)
  const view = getStageView(stageIndex, {
    matchedCount: allMatchedItems.length,
    totalCount: order.items.length,
  })
  const visibleMatchedItems = view.showOffers ? allMatchedItems : []
  const total = getTotal(visibleMatchedItems)
  const paid = view.invoiceAvailable && paymentPaid

  return (
    <div className={styles.page}>
      <SiteHeader payerName={order.payer.name} />
      <main className={styles.container}>
        <div className={styles.breadcrumbs}>
          <span>Мои заявки</span><span className={styles.slash}>/</span><span>Заявка № {order.number}</span>
        </div>
        <div className={styles.titleRow}>
          <h1>Заявка № {order.number}</h1>
          <span className={styles.statusBadge}>{view.title}</span>
        </div>

        <StatusTimeLine stageIndex={stageIndex} view={view} onSelectStage={setStageIndex} />

        <div className={styles.contentGrid}>
          <OrderItems items={order.items} matchedCount={visibleMatchedItems.length} total={total} view={view} />
          <aside className={styles.sidebar} aria-label="Детали заявки">
            <OrderSummary matchedCount={visibleMatchedItems.length} total={total} view={view} />
            <PayerCard payer={order.payer} />
            <InvoiceCard invoice={order.invoice} available={view.invoiceAvailable} paid={paid}
              onTogglePaid={() => setPaymentPaid((current) => !current)} />
          </aside>
        </div>
        <footer className={styles.pageFooter}>Демонстрационный кабинет · Все данные и документы учебные</footer>
      </main>
    </div>
  )
}

export default App
