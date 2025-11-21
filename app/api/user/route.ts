import { NextRequest, NextResponse } from "next/server";

// GET /api/user
export const GET = (req: NextRequest) => {
    return NextResponse.json({ message: "Hello world! " });
} 

// POST request handler
// POST /api/user
export async function POST(req: NextRequest) {
  const data = await req.json()
  // Process the data (in a real app, you would save to a database)
  console.log('Received data:', data)

  return NextResponse.json(
    {
      message: 'Todo created successfully',
      todo: data,
    },
    { status: 201 }
  )
}