const key = 'ss_garment_cart'

function validLine(item) {
  return item && ['id', 'productId', 'name', 'size', 'color', 'image', 'tshirtType']
    .every(field => typeof item[field] === 'string') &&
    item.id.length > 0 && Number.isSafeInteger(item.quantity) && item.quantity > 0 &&
    Number.isFinite(item.price) && item.price >= 0 &&
    (!item.design || typeof item.design.imageUrl === 'string')
}

// A blocked storage read must never trigger an automatic empty write.
export function readCart(getStorage) {
  try {
    const raw = getStorage().getItem(key)
    if (raw === null) return []
    const lines = JSON.parse(raw)
    if (!Array.isArray(lines)) return null
    const ids = new Set()
    for (const line of lines) {
      if (!validLine(line) || ids.has(line.id)) return null
      ids.add(line.id)
    }
    return lines
  } catch {
    return null
  }
}

export function saveCart(getStorage, lines) {
  try {
    getStorage().setItem(key, JSON.stringify(lines))
    return true
  } catch {
    return false
  }
}
