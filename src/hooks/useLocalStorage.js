import { useEffect, useState } from 'react'

// Like useState, but the value survives a browser refresh. Replaced by API calls in CA2.
export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = window.localStorage.getItem(key)
      return saved ? JSON.parse(saved) : initialValue
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Storage may be full or blocked; the app still works in memory.
    }
  }, [key, value])

  return [value, setValue]
}
