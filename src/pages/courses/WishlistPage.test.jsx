import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { LearningProvider } from '../../features/learning/LearningContext.jsx'
import WishlistPage from './WishlistPage.jsx'

describe('WishlistPage', () => {
  beforeEach(() => localStorage.clear())
  afterEach(() => cleanup())

  it('removes a course from wishlist and switches to bookmarks tab', async () => {
    const user = userEvent.setup()
    render(<MemoryRouter><LearningProvider><WishlistPage /></LearningProvider></MemoryRouter>)

    expect(screen.getByText('SQL & Product Analytics')).toBeInTheDocument()
    const removeButtons = screen.getAllByRole('button', { name: /remove/i })
    await user.click(removeButtons[0])
    expect(screen.queryByText('SQL & Product Analytics')).not.toBeInTheDocument()

    await user.click(screen.getByRole('tab', { name: /bookmarks/i }))
    expect(screen.getByText('UI Design Fundamentals')).toBeInTheDocument()
  })
})
