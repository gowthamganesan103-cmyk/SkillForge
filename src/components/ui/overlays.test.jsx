import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Dropdown, Modal, Tabs } from './index.jsx'

describe('UI overlay and navigation primitives', () => {
  it('renders Modal with accessible dialog semantics and closes on Escape', async () => {
    const user = userEvent.setup()
    const onClose = vi.fn()

    render(
      <Modal open title="Enroll in course" description="Confirm enrollment" onClose={onClose}>
        <button type="button">Confirm</button>
      </Modal>,
    )

    expect(screen.getByRole('dialog', { name: 'Enroll in course' })).toBeInTheDocument()
    await user.keyboard('{Escape}')
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('supports keyboard navigation and selection in Tabs', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    const tabs = [
      { id: 'overview', label: 'Overview' },
      { id: 'notes', label: 'Notes', count: 2 },
    ]

    render(<Tabs tabs={tabs} activeTab="overview" onChange={onChange} ariaLabel="Lesson panels" />)

    const first = screen.getByRole('tab', { name: 'Overview' })
    first.focus()
    await user.keyboard('{ArrowRight}')
    expect(onChange).toHaveBeenCalledWith('notes')
  })

  it('opens Dropdown menu and triggers item action', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()

    render(<Dropdown label="Sort" items={[{ id: 'new', label: 'Newest', onSelect }]} />)

    await user.click(screen.getByRole('button', { name: 'Sort' }))
    await user.click(screen.getByRole('menuitem', { name: 'Newest' }))
    expect(onSelect).toHaveBeenCalledTimes(1)
  })
})
