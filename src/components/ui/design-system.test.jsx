import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it } from 'vitest'
import {
  Avatar,
  Badge,
  Button,
  Card,
  EmptyState,
  Input,
  Select,
  Spinner,
  Textarea,
} from './index.jsx'

afterEach(cleanup)

describe('design system components', () => {
  it('renders every supported button variant and size', () => {
    const { rerender } = render(<Button>Save</Button>)
    expect(screen.getByRole('button', { name: 'Save' })).toHaveClass('ds-button--primary', 'ds-button--medium')

    for (const variant of ['secondary', 'outline', 'ghost', 'danger']) {
      rerender(<Button variant={variant} size="large">Save</Button>)
      expect(screen.getByRole('button', { name: 'Save' })).toHaveClass(`ds-button--${variant}`, 'ds-button--large')
    }
  })

  it('prevents interaction while loading and announces progress', () => {
    render(<Button loading>Saving</Button>)

    expect(screen.getByRole('button', { name: 'Loading Saving' })).toBeDisabled()
    expect(screen.getByRole('button')).toHaveAttribute('aria-busy', 'true')
    expect(screen.getByRole('status', { name: 'Loading' })).toBeInTheDocument()
  })

  it('associates input labels, hints, and validation errors accessibly', () => {
    const { rerender } = render(<Input label="Email address" hint="Use your work email" type="email" />)
    const input = screen.getByRole('textbox', { name: 'Email address' })
    expect(input).toHaveAttribute('type', 'email')
    expect(input).toHaveAccessibleDescription('Use your work email')

    rerender(<Input label="Email address" error="Enter a valid email" />)
    expect(screen.getByRole('textbox', { name: 'Email address' })).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getByRole('alert')).toHaveTextContent('Enter a valid email')
  })

  it('supports select options and a disabled placeholder', async () => {
    const user = userEvent.setup()
    render(
      <Select label="Course category" placeholder="Choose a category" options={[
        { value: 'design', label: 'Design' },
        { value: 'development', label: 'Development' },
      ]} />,
    )
    const select = screen.getByRole('combobox', { name: 'Course category' })

    expect(select.options[0]).toBeDisabled()
    await user.selectOptions(select, 'development')
    expect(select).toHaveValue('development')
  })

  it('connects textarea labels and hints', () => {
    render(<Textarea label="About you" hint="A short introduction" rows={4} />)

    expect(screen.getByRole('textbox', { name: 'About you' })).toHaveAccessibleDescription('A short introduction')
  })

  it('renders semantic cards, including a requested element type', () => {
    render(<Card as="article" aria-label="Course summary">Course content</Card>)

    expect(screen.getByRole('article', { name: 'Course summary' })).toHaveClass('ds-card')
  })

  it('supports status badge variants', () => {
    render(<Badge variant="success">Complete</Badge>)

    expect(screen.getByText('Complete')).toHaveClass('ds-badge--success')
  })

  it('renders an image avatar or accessible initials fallback', () => {
    const { rerender } = render(<Avatar name="Alex Morgan" />)
    expect(screen.getByRole('img', { name: 'Alex Morgan avatar' })).toHaveTextContent('AM')

    rerender(<Avatar name="Alex Morgan" src="/alex.png" size="large" />)
    expect(screen.getByRole('img', { name: 'Alex Morgan avatar' }).querySelector('img')).toHaveAttribute('src', '/alex.png')
    expect(screen.getByRole('img', { name: 'Alex Morgan avatar' })).toHaveClass('ds-avatar--large')
  })

  it('announces spinner status with a descriptive label', () => {
    render(<Spinner label="Loading course" size="large" />)

    expect(screen.getByRole('status', { name: 'Loading course' })).toHaveClass('ds-spinner--large')
  })

  it('provides an accessible empty state with an actionable button', async () => {
    const user = userEvent.setup()
    let activated = false
    render(
      <EmptyState
        title="No courses yet"
        description="Explore the catalog to find a course."
        action={<Button onClick={() => { activated = true }}>Explore courses</Button>}
      />,
    )

    expect(screen.getByRole('region', { name: 'No courses yet' })).toHaveAccessibleDescription('Explore the catalog to find a course.')
    await user.click(screen.getByRole('button', { name: 'Explore courses' }))
    expect(activated).toBe(true)
  })

  it('keeps form controls keyboard focusable', async () => {
    const user = userEvent.setup()
    render(<><Input label="First field" /><Button>Next</Button></>)

    await user.tab()
    expect(screen.getByRole('textbox', { name: 'First field' })).toHaveFocus()
    await user.tab()
    expect(screen.getByRole('button', { name: 'Next' })).toHaveFocus()
  })
})
