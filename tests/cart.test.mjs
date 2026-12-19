import test from 'node:test'
import assert from 'node:assert/strict'
import { readCart, saveCart } from '../app/lib/cart-storage.mjs'

const item = { id: '1', productId: 'a', name: 'Polo', quantity: 2, size: 'M',
  color: 'red', tshirtType: 'Classic', price: 599, image: 'shirt.png' }
const withRaw = raw => () => ({ getItem: () => raw })

test('new visitor', () => assert.deepEqual(readCart(withRaw(null)), []))
test('existing cart key and design survive round trip', () => {
  const data = new Map()
  const storage = () => ({ getItem: key => data.get(key), setItem: (k,v) => data.set(k,v) })
  const cart = [{ ...item, design: { imageUrl: 'custom.png' } }]
  assert.equal(saveCart(storage, cart), true)
  assert.ok(data.has('ss_garment_cart'))
  assert.deepEqual(readCart(storage), cart)
  assert.equal(saveCart(storage, []), true)
  assert.deepEqual(readCart(storage), [])
})
for (const [title, value] of Object.entries({
  malformed: '{', object: '{}', duplicate: JSON.stringify([item,item]),
  negative: JSON.stringify([{...item, price: -1}]),
  fractional: JSON.stringify([{...item, quantity: 1.5}]),
  invalidName: JSON.stringify([{...item, name: {}}])
})) test(title, () => assert.equal(readCart(withRaw(value)), null))
test('blocked storage', () => {
  const blocked = () => { throw Error('blocked') }
  assert.equal(readCart(blocked), null)
  assert.equal(saveCart(blocked, [item]), false)
})
test('quota exhausted', () => {
  assert.equal(saveCart(() => ({ setItem() { throw Error('quota') } }), [item]), false)
})
