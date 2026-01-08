'use server';

import { db } from '@/db';
import { locations, requirements, users } from '@/db/schema';
import { getSession } from '@/lib/auth';
import { revalidatePath } from 'next/cache';
import { v4 as uuidv4 } from 'uuid';
import { eq } from 'drizzle-orm';

export async function createLocationAction(prevState: any, formData: FormData) {
    const session = await getSession();
    if (!session?.user || session.user.role !== 'admin') {
        return { error: 'Unauthorized', message: '' };
    }

    const name = formData.get('name') as string;
    const building = formData.get('building') as string;
    const floor = formData.get('floor') as string;
    const roomNumber = formData.get('roomNumber') as string;

    if (!name || !building || !floor || !roomNumber) {
        return { error: 'Missing fields', message: '' };
    }

    const qrCode = uuidv4(); // Generate unique QR code string

    try {
        await db.insert(locations).values({
            name,
            building,
            floor,
            roomNumber,
            qrCode,
        });
    } catch (err) {
        console.error(err);
        return { error: 'Failed to create location', message: '' };
    }

    revalidatePath('/admin/qr');
    return { message: 'Location created successfully', error: '' };
}

export async function assignRequirementAction(prevState: any, formData: FormData) {
    const session = await getSession();
    if (!session?.user || (session.user.role !== 'admin' && session.user.role !== 'superadmin')) {
        return { error: 'Unauthorized', message: '' };
    }

    // Defensive check for arguments (in case of weird useActionState behavior)
    let actualFormData = formData;
    if (!(formData instanceof FormData) && (prevState instanceof FormData)) {
        actualFormData = prevState;
    }

    if (!actualFormData || typeof actualFormData.get !== 'function') {
        console.error('Invalid FormData received in assignRequirementAction', { prevState, formData });
        return { error: 'Invalid form submission', message: '' };
    }

    const requirementId = parseInt(actualFormData.get('requirementId') as string);
    const staffIdRaw = actualFormData.get('staffId');
    const staffId = staffIdRaw ? parseInt(staffIdRaw as string) : null;

    console.log('[ASSIGN_ACTION] Data:', { requirementId, staffId });

    if (!requirementId) {
        console.error('[ASSIGN_ACTION] Missing requirementId');
        return { error: 'Missing requirement ID', message: '' };
    }

    try {
        if (!staffId) {
            // UNASSIGN logic
            await db.update(requirements)
                .set({
                    assignedToId: null,
                    status: 'Pending',
                    updatedAt: new Date()
                })
                .where(eq(requirements.id, requirementId));

            revalidatePath('/dashboard');
            return { message: 'Unassigned successfully', error: '' };
        }

        // ASSIGN logic
        await db.update(requirements)
            .set({
                assignedToId: staffId,
                status: 'Assigned',
                updatedAt: new Date()
            })
            .where(eq(requirements.id, requirementId));

        // Fetch staff and requirement details for email
        const staff = await db.query.users.findFirst({
            where: eq(users.id, staffId),
        });

        const req = await db.query.requirements.findFirst({
            where: eq(requirements.id, requirementId),
        });

        if (staff && req) {
            const { sendEmail } = await import('@/lib/email');
            await sendEmail({
                to: staff.email,
                subject: `New Issue Assigned: ${req.title}`,
                html: `<p>Hi ${staff.name},</p><p>You have been assigned a new issue: <strong>${req.title}</strong>.</p><p>Please check your dashboard for details.</p>`,
            });
        }

    } catch (err) {
        console.error(err);
        return { error: 'Failed to assign', message: '' };
    }

    revalidatePath('/dashboard');
    return { message: 'Assigned successfully', error: '' };
}
