import { cleanup, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, describe, expect, it } from 'vitest'
import { LearningProvider } from '../../features/learning/LearningContext.jsx'
import AdminAnalyticsLogsPage from './AdminAnalyticsLogsPage.jsx'

describe('AdminAnalyticsLogsPage', () => {
  afterEach(() => cleanup())

  it('renders platform KPIs and activity log table', () => {
    render(<MemoryRouter><LearningProvider><AdminAnalyticsLogsPage /></LearningProvider></MemoryRouter>)
    expect(screen.getByRole('heading', { name: /analytics & activity logs/i })).toBeInTheDocument()
    expect(screen.getByRole('table', { name: 'Activity logs' })).toBeInTheDocument()
  })
})
