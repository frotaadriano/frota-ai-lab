import { useLayoutEffect, useState } from 'react'
import { Icon } from './Icon'

const key = 'frota-ai-lab.theme'
type Theme = 'light' | 'dark'

function initialTheme(): Theme {
  try {
    const saved = localStorage.getItem(key)
    if (saved === 'light' || saved === 'dark') return saved
  } catch {
    // O navegador pode bloquear o acesso ao armazenamento.
  }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function ThemeSwitcher() {
  const [theme, setTheme] = useState(initialTheme)
  const dark = theme === 'dark'

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  function toggle() {
    const next = dark ? 'light' : 'dark'
    setTheme(next)
    try {
      localStorage.setItem(key, next)
    } catch {
      // A escolha continua válida em memória até a próxima carga.
    }
  }

  return (
    <button type="button" className="theme-switcher" onClick={toggle}
      aria-label={dark ? 'Ativar tema claro' : 'Ativar tema escuro'}>
      <Icon name={dark ? 'sun' : 'moon'} />
    </button>
  )
}
