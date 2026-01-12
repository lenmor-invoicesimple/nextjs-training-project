import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import DashboardPage from '../page'
import { getIssues } from '@/lib/dal'
import { ISSUE_STATUS, ISSUE_PRIORITY } from '@/db/schema'
import { Status, Priority } from '@/lib/types'
import React from 'react'

// Mock the dependencies
vi.mock('@/lib/dal', () => ({
  getIssues: vi.fn(),
  getCurrentUser: vi.fn(),
}))

// Mock Next.js components
vi.mock('next/link', () => ({
  default: (props: {
    href: string
    children: React.ReactNode
    className?: string
    prefetch?: boolean
    replace?: boolean
    scroll?: boolean
  }) => {
    return React.createElement(
      'a',
      {
        ...props,
        href: props.href,
      },
      props.children
    )
  },
}))


// Mock the formatRelativeTime function
vi.mock('@/lib/utils', () => ({
  formatRelativeTime: vi.fn(() => '2 days ago'),
  cn: vi.fn((...args) => args.join(' ')),
}))

describe('DashboardPage', () => {
  beforeEach(() => {
    // Clear all mocks before each test
    vi.clearAllMocks()
  })

  it('renders the issues list when issues are available', async () => {
        const mockIssues = [
      {
        id: 1,
        title: 'Test Issue 1',
        description: 'Test description',
        status: 'todo' as Status,
        priority: 'medium' as Priority,
        createdAt: new Date(),
        updatedAt: new Date(),
        userId: 'user1',
        user: {
          id: 'user1',
          email: 'user1@example.com',
          password: 'hashed-password',
          createdAt: new Date(),
        },
      },
      {
        id: 2,
        title: 'Test Issue 2',
        description: null,
        status: 'in_progress' as Status,
        priority: 'high' as Priority,
        createdAt: new Date(),
        updatedAt: new Date(),
        userId: 'user2',
        user: {
          id: 'user2',
          email: 'user2@example.com',
          password: 'hashed-password',
          createdAt: new Date(),
        },
      },
    ]

    vi.mocked(getIssues).mockResolvedValue(mockIssues)

    // Render component - await since its RSC
    // NOTE: can also wrap in suspence, but then have to await all assertions
    const Component = await DashboardPage()
    render(Component)

    // Assertions
    expect(screen.getByText('Issues')).toBeInTheDocument()
    expect(screen.getByText('Test Issue 1')).toBeInTheDocument()
    expect(screen.getByText('Test Issue 2')).toBeInTheDocument()
    expect(screen.getByText(ISSUE_STATUS.todo.label)).toBeInTheDocument()
    expect(screen.getByText(ISSUE_STATUS.in_progress.label)).toBeInTheDocument()
    expect(screen.getByText(ISSUE_PRIORITY.medium.label)).toBeInTheDocument()
    expect(screen.getByText(ISSUE_PRIORITY.high.label)).toBeInTheDocument()
    expect(screen.getAllByText('2 days ago')).toHaveLength(2)
  });

    it('renders the empty state when no issues are available', async () => {
    // Setup the mock to return an empty array
    vi.mocked(getIssues).mockResolvedValue([])

    // Render the component (await it since it's an RSC)
    const Component = await DashboardPage()
    render(Component)

    // Assertions
    expect(screen.getByText('No issues found')).toBeInTheDocument()
    expect(
      screen.getByText('Get started by creating your first issue.')
    ).toBeInTheDocument()
    expect(screen.getByText('Create Issue')).toBeInTheDocument()
  })
});