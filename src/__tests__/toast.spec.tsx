/* @vitest-environment jsdom */
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { ToastProvider, useToast } from '@/components/notifications/ToastProvider'

function Demo() {
  const { push } = useToast()
  return <button onClick={() => push({ title: 'Hello', description: 'World' })}>Push</button>
}

describe('ToastProvider', () => {
  it('pushes toast', async () => {
    render(
      <ToastProvider>
        <Demo />
      </ToastProvider>
    )
    screen.getByText('Push').click()
    expect(await screen.findByText('Hello')).toBeTruthy()
  })
})
