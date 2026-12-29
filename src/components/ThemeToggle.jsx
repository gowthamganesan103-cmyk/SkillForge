import { Moon, Sun } from 'lucide-react'

export default function ThemeToggle({ theme, onToggleTheme }) {
  return (
    <button
      className="icon-button theme-button"
      type="button"
      onClick={onToggleTheme}
      aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
    >
      {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
    </button>
  )
}
