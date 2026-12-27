import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

const pages = [
  { name: 'login', path: new URL('../app/login/page.tsx', import.meta.url) },
  { name: 'register', path: new URL('../app/register/page.tsx', import.meta.url) },
]

function findPasswordToggleButton(source) {
  let cursor = 0
  while ((cursor = source.indexOf('<button', cursor)) !== -1) {
    let i = cursor + '<button'.length
    let depth = 0
    let quote = null
    while (i < source.length) {
      const ch = source[i]
      if (quote) {
        if (ch === quote && source[i - 1] !== '\\') quote = null
      } else if (ch === '"' || ch === "'") {
        quote = ch
      } else if (ch === '{') {
        depth++
      } else if (ch === '}') {
        depth--
      } else if (ch === '>' && depth === 0) {
        break
      }
      i++
    }
    const attrs = source.slice(cursor + '<button'.length, i)
    const closeIdx = source.indexOf('</button>', i + 1)
    if (attrs.includes('setShowPassword(!showPassword)') && closeIdx !== -1) {
      return { attrs, inner: source.slice(i + 1, closeIdx) }
    }
    cursor = i + 1
  }
  return null
}

for (const { name, path } of pages) {
  test(`${name} password toggle is accessible and associated with its input`, async () => {
    const source = await readFile(path, 'utf8')

    // Password input must expose id="password" and toggle type via showPassword
    assert.match(source, /<input\b[\s\S]*?\bid="password"[\s\S]*?>/)
    assert.match(source, /type=\{showPassword \? 'text' : 'password'\}/)

    const button = findPasswordToggleButton(source)
    assert.ok(button, `Expected a password toggle <button> in ${name} page`)

    // Must not submit the form
    assert.match(button.attrs, /\btype="button"/)

    // Must expose a dynamic action label reflecting visibility state
    assert.match(button.attrs, /\baria-label=\{showPassword \? 'Hide password' : 'Show password'\}/)

    // Must associate the toggle button with the password input
    assert.match(button.attrs, /\baria-controls="password"/)

    // Both decorative icons must be excluded from the accessible name
    const eyeOffMatch = button.inner.match(/<FiEyeOff\b([^>]*)\/>/)
    const eyeMatch = button.inner.match(/<FiEye\b([^>]*)\/>/)
    assert.ok(eyeOffMatch, `Expected <FiEyeOff /> inside ${name} toggle button`)
    assert.ok(eyeMatch, `Expected <FiEye /> inside ${name} toggle button`)
    assert.match(eyeOffMatch[1], /\baria-hidden="true"/)
    assert.match(eyeMatch[1], /\baria-hidden="true"/)
  })
}
