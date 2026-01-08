'use server';

import { db } from '@/db';
import { requirements, requirementImages, locations, users } from '@/db/schema';
import { getSession } from '@/lib/auth';
import { redirect } from 'next/navigation';

export async function submitRequirementAction(prevState: any, formData: FormData) {
    const session = await getSession();
    if (!session?.user) {
        return { error: 'Unauthorized' };
    }

    try {
        const title = formData.get('title') as string;
        const description = formData.get('description') as string;
        const category = formData.get('category') as any;
        const priority = formData.get('priority') as any;
        const manualLocation = formData.get('manualLocation') as string;
        const imageUrlsString = formData.get('imageUrls') as string;

        const departmentId = formData.get('departmentId') as string;

        if (!title || !description || !category || !departmentId) {
            return { error: 'Missing required fields (Title, Description, Category, or Department)' };
        }

        // Logic for location:
        const parts = manualLocation.split(',').map(s => s.trim());
        const building = parts[0] || 'Unknown';
        const floor = parts[1] || 'Unknown';
        const room = parts[2] || 'Unknown';

        // Try to find existing location or create
        const [newLocation] = await db.insert(locations).values({
            name: manualLocation,
            building,
            floor,
            roomNumber: room,
        }).returning({ id: locations.id });

        const locationId = newLocation.id;

        const [req] = await db.insert(requirements).values({
            title,
            description,
            category,
            priority,
            departmentId: formData.get('departmentId') ? Number(formData.get('departmentId')) : null,
            locationId,
            userId: session.user.id,
            status: 'Pending',
        }).returning({ id: requirements.id });

        if (imageUrlsString) {
            try {
                const urls = JSON.parse(imageUrlsString);
                if (Array.isArray(urls)) {
                    for (const url of urls) {
                        await db.insert(requirementImages).values({
                            requirementId: req.id,
                            imageUrl: url,
                        });
                    }
                }
            } catch (e) {
                console.error('[ERROR] Image JSON parse error', e, 'imageUrlsString:', imageUrlsString);
            }
        }

        // Send confirmation email to user
        try {
            const { sendEmail } = await import('@/lib/email');
            await sendEmail({
                to: session.user.email,
                subject: `Issue Received: ${title}`,
                html: `<p>Hi ${session.user.name},</p><p>We received your issue report: <strong>${title}</strong>.</p><p>Status: Pending</p>`,
            });

            // Notify Department Admin if applicable
            const deptId = parseInt(formData.get('departmentId') as string);
            if (deptId) {
                const { eq, and } = await import('drizzle-orm');
                const deptAdmins = await db.query.users.findMany({
                    where: and(eq(users.role, 'admin'), eq(users.departmentId, deptId)),
                });

                for (const admin of deptAdmins) {
                    await sendEmail({
                        to: admin.email,
                        subject: `New Issue for your Department: ${title}`,
                        html: `<p>Hi ${admin.name},</p><p>A new issue has been reported for your department: <strong>${title}</strong>.</p><p>Please check your admin dashboard.</p>`,
                    });
                }
            }
        } catch (emailErr) {
            console.error('Email send failure (non-blocking)', emailErr);
        }

    } catch (err: any) {
        console.error('Submission error:', err);
        return { error: err.message || 'Failed to submit requirement' };
    }

    redirect('/dashboard');
}

export async function submitQRRequirementAction(prevState: any, formData: FormData) {
    const session = await getSession();
    if (!session?.user) {
        return { error: 'Please login first' };
    }

    try {
        const title = formData.get('title') as string;
        const description = formData.get('description') as string;
        const category = formData.get('category') as any;
        const priority = formData.get('priority') as any;
        const locationId = parseInt(formData.get('locationId') as string);
        const imageUrlsString = formData.get('imageUrls') as string;

        const departmentId = formData.get('departmentId') as string;

        if (!title || !description || !category || !locationId || !departmentId) {
            return { error: 'Missing required fields (Title, Description, Category, Location, or Department)' };
        }

        const [req] = await db.insert(requirements).values({
            title,
            description,
            category,
            priority,
            departmentId: formData.get('departmentId') ? Number(formData.get('departmentId')) : null, // Optional for QR if not selected
            locationId, // Use the ID from the QR lookup
            userId: session.user.id,
            status: 'Pending',
        }).returning({ id: requirements.id });

        if (imageUrlsString) {
            try {
                const urls = JSON.parse(imageUrlsString);
                if (Array.isArray(urls)) {
                    for (const url of urls) {
                        await db.insert(requirementImages).values({
                            requirementId: req.id,
                            imageUrl: url,
                        });
                    }
                }
            } catch (e) {
                console.error('[ERROR] Image JSON parse error', e, 'imageUrlsString:', imageUrlsString);
            }
        }

        // Send confirmation email
        try {
            const { sendEmail } = await import('@/lib/email');
            await sendEmail({
                to: session.user.email,
                subject: `Issue Received (QR): ${title}`,
                html: `<p>Hi ${session.user.name},</p><p>We received your issue report via QR Scan: <strong>${title}</strong>.</p><p>Status: Pending</p>`,
            });
        } catch (emailErr) {
            console.error('Email send failure (non-blocking)', emailErr);
        }

    } catch (err: any) {
        console.error('Submission error:', err);
        return { error: err.message || 'Failed to submit requirement' };
    }

    redirect('/dashboard');
}

export async function deleteRequirementAction(requirementId: number) {
    const session = await getSession();
    if (!session?.user) {
        return { error: 'Unauthorized' };
    }

    try {
        const { eq } = await import('drizzle-orm');
        const { revalidatePath } = await import('next/cache');

        // Fetch the requirement to check permissions
        const req = await db.query.requirements.findFirst({
            where: eq(requirements.id, requirementId),
        });

        if (!req) {
            return { error: 'Requirement not found' };
        }

        // Permission Check:
        // 1. SuperAdmin can delete anything
        // 2. Reporter (userId) can delete their own
        // 3. Dept Admin can delete if it's in their department
        const isSuperAdmin = session.user.role === 'superadmin';
        const isOwner = req.userId === session.user.id;
        const isDeptAdmin = session.user.role === 'admin' && req.departmentId === session.user.departmentId;

        if (!isSuperAdmin && !isOwner && !isDeptAdmin) {
            return { error: 'Permission denied' };
        }

        await db.delete(requirements).where(eq(requirements.id, requirementId));

        revalidatePath('/dashboard');

        return { success: true };
    } catch (err: any) {
        console.error('Deletion error:', err);
        return { error: err.message || 'Failed to delete requirement' };
    }
}
