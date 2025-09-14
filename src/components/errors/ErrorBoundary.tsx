import { Component, ErrorInfo, ReactNode } from 'react'

interface Props {
  children: ReactNode
}

interface State {
  hasError: boolean
  message?: string
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error.message }
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('ErrorBoundary caught', error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="container mx-auto p-6">
          <div className="glass rounded-2xl p-8 text-center">
            <h2 className="text-2xl font-semibold mb-2 gradient-text">Something went wrong</h2>
            <p className="text-gray-300 mb-4">{this.state.message}</p>
            <button className="px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500" onClick={() => location.reload()}>
              Retry
            </button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}
