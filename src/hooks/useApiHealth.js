import { useEffect, useState } from 'react'
import { checkApiHealth } from '../services/api'

export function useApiHealth() {
  const [status, setStatus] = useState('checking')

  useEffect(() => {
    let alive = true
    ;(async () => {
      try {
        await checkApiHealth()
        if (alive) setStatus('ok')
      } catch {
        if (alive) setStatus('down')
      }
    })()
    return () => {
      alive = false
    }
  }, [])

  return status
}
