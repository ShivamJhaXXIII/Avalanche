import { Link, useLocation } from 'react-router-dom'

export function Breadcrumbs() {
  const { pathname } = useLocation()
  if (pathname === '/') return null
  const parts = pathname.split('/').filter(Boolean)
  const items = parts.map((p, idx) => {
    const path = '/' + parts.slice(0, idx + 1).join('/')
    const label = decodeURIComponent(p)
    return { path, label }
  })
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-gray-400 mb-4">
      <ol className="flex items-center gap-2 flex-wrap">
        <li><Link to="/" className="hover:text-white">Home</Link></li>
        {items.map((it, i) => (
          <li key={it.path} className="flex items-center gap-2">
            <span>/</span>
            {i === items.length - 1 ? (
              <span className="text-white">{it.label}</span>
            ) : (
              <Link to={it.path} className="hover:text-white">{it.label}</Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
