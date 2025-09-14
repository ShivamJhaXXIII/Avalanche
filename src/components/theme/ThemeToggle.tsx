import { useTheme } from '../../theme/ThemeProvider'
import { Moon, Sun } from 'lucide-react'

export function ThemeToggle() {
  const { theme, toggle } = useTheme()
  return (
    <button
      aria-label="Toggle theme"
      onClick={toggle}
      className="relative inline-flex h-9 w-16 items-center rounded-full glass px-1 hover:shadow-glow"
    >
      <span
        className={`absolute inset-y-1 transition-all ${
          theme === 'dark' ? 'left-1' : 'left-8'
        }`}
      >
        <span className="h-7 w-7 rounded-full gradient-accent block shadow-soft" />
      </span>
      <Sun className="w-4 h-4 text-yellow-400 ml-auto mr-2" />
      <Moon className="w-4 h-4 text-cyan-300 ml-2" />
    </button>
  )
}
