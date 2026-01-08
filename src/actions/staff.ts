'use server';

import { db } from '@/db';
import { requirements, statusHistory, users } from '@/db/schema';
import { getSession } from '@/lib/auth';
import { eq } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';

export async function updateStatusAction(prevState: any, formData: FormData) {
    const session = await getSession();
    if (!session?.user || (session.user.role !== 'staff' && session.user.role !== 'teacher' && session.user.role !== 'admin')) {
        return { success: false, error: 'Unauthorized' };
    }

    const requirementId = parseInt(formData.get('requirementId') as string);
    const newStatus = formData.get('status') as any;

    if (!requirementId || !newStatus) {
        return { success: false, error: 'Missing fields' };
    }

    try {
        const savedReq = await db.query.requirements.findFirst({
            where: eq(requirements.id, requirementId),
            columns: { status: true, userId: true, title: true }
        });

        if (!savedReq) return { success: false, error: 'Not found' };

        // Update
        await db.update(requirements)
            .set({ status: newStatus, updatedAt: new Date() })
            .where(eq(requirements.id, requirementId));

        // Log history
        await db.insert(statusHistory).values({
            requirementId,
            oldStatus: savedReq.status,
            newStatus,
            changedByUserId: session.user.id,
        });

        // Notify user via Email
        const { sendEmail } = await import('@/lib/email');
        const user = await db.query.users.findFirst({
            where: eq(users.id, savedReq.userId),
            columns: { email: true, name: true }
        });

        if (user) {
            await sendEmail({
                to: user.email,
                subject: `Issue Status Updated: ${savedReq.title}`,
                html: `<p>Hi ${user.name},</p><p>Your issue <strong>${savedReq.title}</strong> is now <strong>${newStatus}</strong>.</p>`,
            });
        }

    } catch (err) {
        console.error(err);
        return { success: false, error: 'Failed to update status' };
    }

    revalidatePath('/dashboard');
    return { success: true, message: 'Status updated' };
}
