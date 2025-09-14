import { Slot } from '@radix-ui/react-slot'
import { cn } from '../../lib/cn'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean
  variant?: 'primary' | 'secondary' | 'ghost'
}

export function Button({ asChild, className, variant = 'primary', ...props }: ButtonProps) {
  const Comp = asChild ? Slot : 'button'
  const base = 'inline-flex items-center gap-2 rounded-lg px-4 py-2 transition focus:outline-none focus:ring-2 focus:ring-cyan-500'
  const styles = {
    primary: 'bg-cyan-600 hover:bg-cyan-500 text-white shadow-soft',
    secondary: 'glass text-white hover:shadow-glow',
    ghost: 'hover:bg-white/10 text-white',
  }[variant]
  return <Comp className={cn(base, styles, className)} {...props} />
}
