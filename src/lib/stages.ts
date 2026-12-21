type StageStats = {
  matchedCount: number
  totalCount: number
}

type StageDefinition = {
  title: string
  message: string
  action: (stats: StageStats) => string
  showOffers: boolean
  invoiceAvailable: boolean
  pendingLabel: string
  pendingShippingLabel: string
  totalLabel: string
  totalNote: string
  summaryLabel: string | null
}

export type StageView = Omit<StageDefinition, 'action'> & { action: string }

export const stages: readonly StageDefinition[] = [
  {
    title: 'Заявка получена',
    message: 'Заявка получена и передана специалисту',
    action: () => 'Подбор товаров начнётся в ближайшее время. От вас пока ничего не требуется.',
    showOffers: false,
    invoiceAvailable: false,
    pendingLabel: 'Подбор ещё не начат',
    pendingShippingLabel: '—',
    totalLabel: 'Итог пока не рассчитан',
    totalNote: 'Стоимость появится после подбора товаров.',
    summaryLabel: null,
  },
  {
    title: 'Подбор товаров',
    message: 'Подбираем товары по вашей заявке',
    action: ({ matchedCount, totalCount }) => `Подобрано ${matchedCount} из ${totalCount} позиций. От вас пока ничего не требуется.`,
    showOffers: true,
    invoiceAvailable: false,
    pendingLabel: 'Ожидает подбора',
    pendingShippingLabel: 'Уточняется',
    totalLabel: 'Предварительный итог',
    totalNote: 'Неподобранные позиции не входят в итог. Стоимость может измениться.',
    summaryLabel: 'Предварительная стоимость',
  },
  {
    title: 'Предложение готово',
    message: 'Предложение по подобранным товарам готово',
    action: ({ matchedCount, totalCount }) => `Проверьте предложение по ${matchedCount} из ${totalCount} позиций. Остальные пока не включены.`,
    showOffers: true,
    invoiceAvailable: false,
    pendingLabel: 'Без предложения',
    pendingShippingLabel: '—',
    totalLabel: 'Предварительный итог',
    totalNote: 'Позиции без предложения не входят в итог. Стоимость может измениться.',
    summaryLabel: 'Предварительная стоимость',
  },
  {
    title: 'Счёт выставлен',
    message: 'Учебный счёт доступен для скачивания',
    action: ({ matchedCount, totalCount }) => `Ознакомьтесь со счётом по ${matchedCount} из ${totalCount} позиций.`,
    showOffers: true,
    invoiceAvailable: true,
    pendingLabel: 'Без предложения',
    pendingShippingLabel: '—',
    totalLabel: 'Итого по счёту',
    totalNote: 'Счёт охватывает только позиции с предложением.',
    summaryLabel: 'Сумма по счёту',
  },
  {
    title: 'Заявка обработана',
    message: 'Обработка заявки завершена',
    action: ({ matchedCount, totalCount }) => `Предложение подготовлено по ${matchedCount} из ${totalCount} позиций. Статус оплаты указан отдельно.`,
    showOffers: true,
    invoiceAvailable: true,
    pendingLabel: 'Не включена в предложение',
    pendingShippingLabel: '—',
    totalLabel: 'Итого по счёту',
    totalNote: 'Сумма включает только позиции с предложением.',
    summaryLabel: 'Сумма по счёту',
  },
]

export function getStageView(index: number, stats: StageStats): StageView {
  const stage = stages[index] ?? stages[1]
  return { ...stage, action: stage.action(stats) }
}
