import '@testing-library/jest-dom/vitest'

if (typeof window !== 'undefined') {
  window.scrollTo = () => {}
}

if (typeof window !== 'undefined' && typeof window.localStorage?.clear !== 'function') {
  let store = new Map()
  const memoryStorage = {
    get length() {
      return store.size
    },
    clear() {
      store.clear()
    },
    getItem(key) {
      const k = String(key)
      return store.has(k) ? store.get(k) : null
    },
    key(index) {
      return Array.from(store.keys())[index] ?? null
    },
    removeItem(key) {
      store.delete(String(key))
    },
    setItem(key, value) {
      store.set(String(key), String(value))
    },
  }
  Object.defineProperty(window, 'localStorage', {
    value: memoryStorage,
    configurable: true,
    writable: true,
  })
}
