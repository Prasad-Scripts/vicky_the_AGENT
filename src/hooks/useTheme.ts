import { useCallback, useEffect, useState } from 'react'

export type Theme = 'blue' | 'red'

export function useTheme() {
  const [theme, setTheme] = useState<Theme>('blue')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  const toggleTheme = useCallback(
    () => setTheme((current) => (current === 'blue' ? 'red' : 'blue')),
    [],
  )

  return { theme, toggleTheme }
}
