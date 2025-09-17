import { db } from '@/db'
import { getSession } from './auth'
import { eq } from 'drizzle-orm'
import { cache } from 'react'
import { unstable_cacheTag as cacheTag } from 'next/cache'
import { issues, users } from '@/db/schema'
import { mockDelay } from './utils'

// cache
export const getCurrentUser = cache(async () => {
  console.log(">>> getCurrentUser called")
  await mockDelay(1000)
  const session = await getSession()
  if (!session) {
    return null
  }

  try {
    const results = await db
      .select()
      .from(users)
      .where(eq(users.id, session.userId))

    return results[0] || null
  } catch (e) {
    console.error(e)
    return null
  }
})

export const getUserByEmail = async (email: string) => {
  try {
    const user = await db.query.users.findFirst({
      where: eq(users.email, email),
    })

    return user
  } catch (e) {
    console.error(e)
    return null
  }
}

export async function getIssues() {
  'use cache'
  cacheTag('issues')

  try {
    await mockDelay(1000)
    const result = await db.query.issues.findMany({
      // join table
      // issues relationship with user
      // include user info on payload
      with: {
        user: true,
      },
      orderBy: (issues, { desc }) => [desc(issues.createdAt)],
    })
    return result
  } catch (error) {
    console.error('Error fetching issues:', error)
    throw new Error('Failed to fetch issues')
  }
}

export const getIssue = async (id: number) => {
  try {
    await mockDelay(500)

    const issue = await db.query.issues.findFirst({
      where: eq(issues.id, id),
      // need user join also
      with: {
        user: true,
      },
    })
    return issue
  } catch (e) {
    console.error(e)
    return null // not found
  }

}