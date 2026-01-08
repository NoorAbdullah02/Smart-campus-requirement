import { openai } from '@ai-sdk/openai';
import { streamText, tool } from 'ai';
import { z } from 'zod';
import { db } from '@/db';
import { requirements, locations } from '@/db/schema';
import { eq, ilike } from 'drizzle-orm';

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

export async function POST(req: Request) {
    const { messages } = await req.json();

    const result = await streamText({
        model: openai('gpt-3.5-turbo'),
        messages,
        system: `You are a helpful Smart Campus Assistant. 
    You can help users create issues or check status. 
    If a user wants to create an issue, ask for details if missing (Title, Description, Category, Priority, Location).
    Categories: IT, Hostel, Lab, Library, Transport, Facility.
    Priorities: Low, Medium, High, Emergency.`,
        tools: {
            createIssue: tool({
                description: 'Create a new campus requirement/issue',
                parameters: z.object({
                    title: z.string().describe('The title of the issue'),
                    description: z.string().describe('Detailed description'),
                    category: z.enum(['IT', 'Hostel', 'Lab', 'Library', 'Transport', 'Facility']),
                    priority: z.enum(['Low', 'Medium', 'High', 'Emergency']),
                    locationName: z.string().describe('The name or room number of the location'),
                }),
                execute: (async ({ title, description, category, priority, locationName }: any) => {
                    // Find location by name (fuzzy match or exact)
                    // For simplicity, we search matches.
                    const location = await db.query.locations.findFirst({
                        where: (locations, { or, eq, like }) =>
                            or(ilike(locations.name, `%${locationName}%`), ilike(locations.roomNumber, `%${locationName}%`))
                    });

                    if (!location) {
                        return { error: `Location "${locationName}" not found. Please provide a valid location name.` };
                    }

                    // We don't have user session here easily unless we pass it from client headers or cookies.
                    // For now, let's assume a default user or try to get session from cookies.
                    // But `streamText` execute function context...
                    // We can use `cookies()` inside here since it's Next.js Server Action-like context?
                    // Actually, tools run on server. `cookies()` should be available.

                    // Let's import cookies.
                    const { cookies } = await import('next/headers');
                    const { decrypt } = await import('@/lib/auth');
                    const cookie = (await cookies()).get('session')?.value;
                    const session = cookie ? await decrypt(cookie) : null;

                    if (!session?.user) {
                        return { error: 'You must be logged in to create an issue.' };
                    }

                    try {
                        const [req] = await db.insert(requirements).values({
                            title,
                            description,
                            category: category as any,
                            priority: priority as any,
                            locationId: location.id,
                            userId: session.user.id,
                            status: 'Pending',
                        }).returning({ id: requirements.id });

                        return { success: true, issueId: req.id, message: 'Issue created successfully!' };
                    } catch (e) {
                        console.error(e);
                        return { error: 'Database error occurred.' };
                    }
                }) as any,
            } as any),
            checkStatus: tool({
                description: 'Check the status of an issue by ID',
                parameters: z.object({
                    issueId: z.number(),
                }),
                execute: (async ({ issueId }: any) => {
                    const req = await db.query.requirements.findFirst({
                        where: eq(requirements.id, issueId),
                        columns: { status: true, title: true }
                    });
                    if (!req) return { error: 'Issue not found' };
                    return { status: req.status, title: req.title };
                }) as any
            } as any)
        },
    });

    return result.toTextStreamResponse();
}
