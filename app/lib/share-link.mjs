// Copies the editor link and reports what happened, so the caller only
// shows success when the clipboard write actually worked.
export async function copyShareLink(url, clipboard) {
  if (!clipboard || typeof clipboard.writeText !== 'function') return 'unavailable'
  try {
    await clipboard.writeText(url)
    return 'copied'
  } catch {
    return 'failed'
  }
}
