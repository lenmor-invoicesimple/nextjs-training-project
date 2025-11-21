// GET all issues

import { db } from "@/db";
import { issues } from "@/db/schema";
import { getCurrentUser } from "@/lib/dal";
import { NextResponse } from "next/server";

export const GET = async () => {
    try {
        const allIssues = await db.query.issues.findMany({})
        return NextResponse.json(allIssues)
    } catch (error) {
        console.error('Error fetching issues: ', error)

        return NextResponse.json({
            error: 'Failed to fetch issues'
        }, {
            status: 500
        })
    }
}

export const POST = async (request: Request) => {

    try {
        const data = await request.json();

        let userId

        if (!data.userId) {
            const user = await getCurrentUser()

            if (!user) {
                return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
            }

            userId = user.id
        }

        userId = data.userId

        // const data = await request.json();
        const newIssueData = {
            ...data,
            userId
        }

        const newIssue = await db.insert(issues).values(newIssueData).returning()
        return NextResponse.json({ data: newIssue[0], message: 'Issue created successfully' }, { status: 201 })
    } catch (error) {
        console.error('Error creating issue: ', error)

        return NextResponse.json({
            error: 'Failed to create issue'
        }, {
            status: 500
        })
    }
}