import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { ErrorState, Skeleton, ToastProvider, Tooltip, useToast } from './index.jsx'

function ToastTrigger() {
  const { showToast } = useToast()
  return (
    <button type="button" onClick={() => showToast('Saved changes', 'success', 0)}>
      Notify
    </button>
  )
}

describe('UI feedback primitives', () => {
  it('shows and dismisses toast notifications', async () => {
    const user = userEvent.setup()
    render(
      <ToastProvider>
        <ToastTrigger />
      </ToastProvider>,
    )

    await user.click(screen.getByRole('button', { name: 'Notify' }))
    expect(screen.getByRole('status')).toHaveTextContent('Saved changes')

    await user.click(screen.getByRole('button', { name: 'Dismiss notification' }))
    expect(screen.queryByText('Saved changes')).not.toBeInTheDocument()
  })

  it('renders Tooltip, Skeleton, and ErrorState with retry action', async () => {
    const user = userEvent.setup()
    const onRetry = vi.fn()

    render(
      <div>
        <Tooltip content="Helpful tip">
          <button type="button">Hover me</button>
        </Tooltip>
        <Skeleton width="120px" height="16px" />
        <ErrorState title="Load failed" description="Unable to fetch courses." onRetry={onRetry} />
      </div>,
    )

    expect(screen.getByRole('tooltip')).toHaveTextContent('Helpful tip')
    expect(screen.getByRole('alert')).toHaveTextContent('Load failed')
    await user.click(screen.getByRole('button', { name: 'Try again' }))
    expect(onRetry).toHaveBeenCalledTimes(1)
  })
})
