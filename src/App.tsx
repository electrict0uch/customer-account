import { useState } from 'react'
import {
  AlertTriangle, Box, Check, CheckCircle2, ChevronDown, Download,
  FileText, Info, LockKeyhole, PackageSearch, UserRound,
} from 'lucide-react'
import orderJson from './data/order.json'
import { getStageView, stages } from './lib/stages'
import { formatMoney, formatQuantity, getMatchedItems, getTotal } from './lib/order'
import type { Order, OrderItem } from './types'
import styles from './App.module.css'

const order = orderJson as Order

function OrderRow({ item, showOffer, pendingLabel }: { item: OrderItem; showOffer: boolean; pendingLabel: string }) {
  const matched = showOffer && item.status === 'matched'
  return (
    <tr className={matched ? styles.itemRow : `${styles.itemRow} ${styles.pendingRow}`}>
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

function App() {
  const [stageIndex, setStageIndex] = useState(1)
  const [paymentPaid, setPaymentPaid] = useState(order.paymentStatus === 'paid')
  const view = getStageView(stageIndex)
  const matchedItems = getMatchedItems(order, view.showOffers)
  const total = getTotal(matchedItems)
  const invoiceAvailable = stageIndex >= 3
  const paid = invoiceAvailable && paymentPaid
  const invoiceHref = `${import.meta.env.BASE_URL}${order.invoice.url.replace(/^\//, '')}`

  function chooseStage(index: number) {
    setStageIndex(index)
    if (index < 3) setPaymentPaid(false)
  }

  return (
    <div className={styles.page}>
      <header className={styles.siteHeader}>
        <div className={styles.headerInner}>
          <div className={styles.brand}><Box size={31} strokeWidth={2.2} aria-hidden="true" /><span>Кабинет покупателя</span></div>
          <div className={styles.account}>
            <span className={styles.avatar}><UserRound size={20} aria-hidden="true" /></span>
            <span className={styles.accountName}>{order.payer.name}</span>
            <ChevronDown size={16} aria-hidden="true" />
          </div>
        </div>
      </header>

      <main className={styles.container}>
        <nav className={styles.breadcrumbs} aria-label="Навигация">
          <span>Мои заявки</span><span className={styles.slash}>/</span><span>Заявка № {order.number}</span>
        </nav>
        <div className={styles.titleRow}><h1>Заявка № {order.number}</h1><span className={styles.statusBadge}>{view.title}</span></div>

        <section className={`${styles.card} ${styles.timelineCard}`} aria-labelledby="progress-title">
          <div className={styles.sectionHeading}>
            <h2 id="progress-title">Ход обработки заявки</h2>
            <div className={styles.demoNote}><span className={styles.demoBadge}>Демо-режим</span><span>Выберите этап, чтобы посмотреть состояние</span></div>
          </div>
          <ol className={styles.timeline} aria-label="Этапы обработки заявки">
            {stages.map((stage, index) => (
              <li key={stage.title} className={`${styles.timelineStep} ${index < stageIndex ? styles.stepDone : ''} ${index === stageIndex ? styles.stepCurrent : ''}`}>
                <button type="button" className={styles.stepButton} onClick={() => chooseStage(index)}
                  aria-current={index === stageIndex ? 'step' : undefined}
                  aria-label={`${stage.title}. ${index === stageIndex ? 'Текущий этап' : 'Показать этап'}`}>
                  <span className={styles.stepDot}>{index < stageIndex ? <Check size={18} strokeWidth={3} /> : index === stageIndex ? <span className={styles.innerDot} /> : null}</span>
                  <span className={styles.stepLabel}>{stage.title}</span>
                </button>
              </li>
            ))}
          </ol>
          <div className={styles.notice} role="status" aria-live="polite">
            <Info size={22} aria-hidden="true" /><div><strong>{view.message}</strong><span>{view.action}</span></div>
          </div>
        </section>

        <div className={styles.contentGrid}>
          <section className={`${styles.card} ${styles.itemsCard}`} aria-labelledby="items-title">
            <div className={styles.itemsHeading}><h2 id="items-title">Товарные позиции</h2><span>{matchedItems.length} из {order.items.length} подобрано</span></div>
            <div className={styles.progressTrack} role="progressbar" aria-label="Подобрано позиций" aria-valuenow={matchedItems.length} aria-valuemin={0} aria-valuemax={order.items.length}>
              <span style={{ width: `${(matchedItems.length / order.items.length) * 100}%` }} />
            </div>
            <div className={styles.tableWrap}>
              <table className={styles.itemsTable}>
                <thead><tr><th scope="col">№</th><th scope="col">Позиция заявки / предложенный товар</th><th scope="col">Кол-во</th><th scope="col">Цена</th><th scope="col">Сумма</th><th scope="col">Отгрузка</th></tr></thead>
                <tbody>{order.items.map((item) => <OrderRow key={item.id} item={item} showOffer={view.showOffers} pendingLabel={view.pendingLabel} />)}</tbody>
              </table>
            </div>
            <div className={styles.itemsFooter}>
              <div><strong>{matchedItems.length ? 'Предварительный итог' : 'Итог пока не рассчитан'}</strong>
                <p>{view.totalNote}</p></div>
              <strong className={styles.footerTotal}>{matchedItems.length ? formatMoney(total) : '—'}</strong>
            </div>
          </section>

          <aside className={styles.sidebar} aria-label="Детали заявки">
            <section className={`${styles.card} ${styles.summaryCard}`} aria-labelledby="sum-title">
              <h2 id="sum-title">Сумма заявки</h2>
              <div className={styles.bigAmount}>{matchedItems.length ? formatMoney(total) : '—'}</div>
              <p>{matchedItems.length ? `По ${matchedItems.length} подобранным позициям` : 'Позиции ещё не оценены'}</p>
              <div className={styles.warning}><AlertTriangle size={18} aria-hidden="true" /><span>Предварительная стоимость</span></div>
            </section>
            <section className={`${styles.card} ${styles.payerCard}`} aria-labelledby="payer-title">
              <h2 id="payer-title">Покупатель и плательщик</h2>
              <strong>{order.payer.name}</strong>
              <div className={styles.requisites}><span>ИНН {order.payer.inn}</span><span>КПП {order.payer.kpp}</span></div>
              <p>{order.payer.address}</p><p className={styles.trainingNote}>Учебные реквизиты</p>
            </section>
            <section className={`${styles.card} ${styles.invoiceCard}`} aria-labelledby="invoice-title">
              <h2 id="invoice-title">Счёт на оплату</h2>
              <div className={styles.invoiceStatus}><FileText size={28} aria-hidden="true" />
                <span className={invoiceAvailable ? styles.invoiceReady : styles.invoiceWaiting}>{invoiceAvailable ? `№ ${order.invoice.number}` : 'Счёт не выставлен'}</span>
              </div>
              {invoiceAvailable ? (
                <a className={styles.downloadButton} href={invoiceHref} download={order.invoice.filename}><Download size={18} aria-hidden="true" /> Скачать счёт PDF</a>
              ) : (
                <button className={styles.disabledButton} type="button" disabled><LockKeyhole size={18} aria-hidden="true" /> Скачать счёт PDF</button>
              )}
              <p>{invoiceAvailable ? 'Учебный счёт. Не для реальных платежей.' : 'Будет доступен после выставления'}</p>
              {invoiceAvailable && <div className={styles.paymentBlock}>
                <span>Статус оплаты</span>
                <strong className={paid ? styles.paidStatus : styles.unpaidStatus}>{paid ? <CheckCircle2 size={16} aria-hidden="true" /> : null}{paid ? 'Оплачено' : 'Ожидает оплаты'}</strong>
                <button type="button" onClick={() => setPaymentPaid(!paid)}>{paid ? 'Показать без оплаты' : 'Показать оплату'} <span>· демо</span></button>
              </div>}
            </section>
          </aside>
        </div>
        <footer className={styles.pageFooter}>Демонстрационный кабинет · Все данные и документы учебные</footer>
      </main>
    </div>
  )
}

export default App
