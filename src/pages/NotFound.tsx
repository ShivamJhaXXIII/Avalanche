import { Link } from 'react-router-dom'

export function NotFound() {
  return (
    <div className="text-center space-y-4">
      <h2 className="text-3xl font-bold gradient-text">404 - Not Found</h2>
      <p className="text-gray-300">The page you are looking for does not exist.</p>
      <Link to="/" className="px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500">Go Home</Link>
    </div>
  )
}
