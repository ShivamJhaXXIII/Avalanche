/* @vitest-environment jsdom */
import { describe, it, expect, beforeAll } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import { render, screen } from '@testing-library/react'
import { ThemeProvider } from '../theme/ThemeProvider'
import { ToastProvider } from '@/components/notifications/ToastProvider'
import { WagmiProvider } from 'wagmi'
import { config } from '../web3/wagmi'
import App from '../App'

// Basic routing smoke tests

describe('Routing', () => {
  beforeAll(() => {
    // jsdom does not implement matchMedia by default
    if (!window.matchMedia) {
      // @ts-ignore
      window.matchMedia = () => ({
        matches: false,
        media: '',
        onchange: null,
        addEventListener: () => {},
        removeEventListener: () => {},
        addListener: () => {},
        removeListener: () => {},
        dispatchEvent: () => false,
      })
    }
  })
  it('renders home', () => {
    render(
      <WagmiProvider config={config}>
        <ToastProvider>
          <ThemeProvider>
            <MemoryRouter initialEntries={['/']}>
              <App />
            </MemoryRouter>
          </ThemeProvider>
        </ToastProvider>
      </WagmiProvider>
    )
    expect(screen.getByText(/Discover Vibrant Quests/i)).toBeTruthy()
  })

  it('renders not found', () => {
    render(
      <WagmiProvider config={config}>
        <ToastProvider>
          <ThemeProvider>
            <MemoryRouter initialEntries={['/nope']}>
              <App />
            </MemoryRouter>
          </ThemeProvider>
        </ToastProvider>
      </WagmiProvider>
    )
    expect(screen.getByText(/Not Found/i)).toBeTruthy()
  })
})
