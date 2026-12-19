import test from 'node:test'
import assert from 'node:assert/strict'
import { copyShareLink } from '../app/lib/share-link.mjs'

const url = 'https://example.test/design'

test('reports copied after the write resolves', async () => {
  let written
  const clipboard = { writeText: async text => { written = text } }
  assert.equal(await copyShareLink(url, clipboard), 'copied')
  assert.equal(written, url)
})
test('reports failed when access is denied', async () => {
  const clipboard = { writeText: async () => { throw new DOMException('denied', 'NotAllowedError') } }
  assert.equal(await copyShareLink(url, clipboard), 'failed')
})
test('reports unavailable without a clipboard API', async () => {
  assert.equal(await copyShareLink(url, undefined), 'unavailable')
  assert.equal(await copyShareLink(url, {}), 'unavailable')
})
