import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const order = JSON.parse(readFileSync(new URL('../src/data/order.json', import.meta.url), 'utf8'))

test('учебная заявка содержит согласованные позиции и суммы', () => {
  const matched = order.items.filter((item) => item.status === 'matched')
  const pending = order.items.filter((item) => item.status === 'pending')

  assert.equal(order.items.length, order.totalCount)
  assert.equal(matched.length, order.processedCount)
  assert.equal(matched.length + pending.length, order.items.length)

  for (const item of matched) {
    assert.equal(item.unitPriceKopecks * item.quantity, item.lineTotalKopecks, `Позиция ${item.id}`)
  }
  for (const item of pending) {
    assert.equal(item.unitPriceKopecks, null, `Позиция ${item.id}`)
    assert.equal(item.lineTotalKopecks, null, `Позиция ${item.id}`)
  }
  assert.equal(
    matched.reduce((sum, item) => sum + item.lineTotalKopecks, 0),
    order.totalKopecks,
  )
})
