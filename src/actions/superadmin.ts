'use server';

import { db } from '@/db';
import { departments, users } from '@/db/schema';
import { getSession, hashPassword } from '@/lib/auth';
import { revalidatePath } from 'next/cache';
import { eq } from 'drizzle-orm';

export async function createDepartmentAction(prevState: any, formData: FormData) {
    const session = await getSession();
    if (!session?.user || session.user.role !== 'superadmin') {
        return { error: 'Unauthorized', success: false };
    }

    const name = formData.get('name') as string;

    if (!name || name.trim() === '') {
        return { error: 'Department name is required', success: false };
    }

    try {
        await db.insert(departments).values({
            name: name.trim(),
        });
    } catch (err) {
        console.error('Error creating department:', err);
        return { error: 'Failed to create department. Name might be duplicate.', success: false };
    }

    revalidatePath('/dashboard');
    return { success: true, error: '', message: 'Department created successfully' };
}

export async function createDepartmentAdminAction(prevState: any, formData: FormData) {
    const session = await getSession();
    if (!session?.user || session.user.role !== 'superadmin') {
        return { error: 'Unauthorized', success: false };
    }

    const name = formData.get('name') as string;
    const email = (formData.get('email') as string).toLowerCase().trim();
    const password = formData.get('password') as string;
    const departmentId = parseInt(formData.get('departmentId') as string);

    if (!name || !email || !password || !departmentId) {
        return { error: 'All fields are required', success: false };
    }

    // Check if user exists
    const existingUser = await db.query.users.findFirst({
        where: eq(users.email, email),
    });

    if (existingUser) {
        return { error: 'User with this email already exists', success: false };
    }

    const hashedPassword = await hashPassword(password);

    try {
        await db.insert(users).values({
            name,
            email,
            password: hashedPassword,
            plainTextPassword: password, // Save for Superadmin visibility
            role: 'admin',
            departmentId: departmentId,
        });
    } catch (err) {
        console.error('Error creating department admin:', err);
        return { error: 'Failed to create admin.', success: false };
    }

    revalidatePath('/dashboard');
    return {
        success: true,
        error: '',
        message: 'Department Admin created successfully',
        createdUser: { email, password } // Return for "One Time View"
    };
}

export async function deleteDepartmentAction(departmentId: number) {
    const session = await getSession();
    if (!session?.user || session.user.role !== 'superadmin') {
        return { error: 'Unauthorized', success: false };
    }

    try {
        await db.delete(departments).where(eq(departments.id, departmentId));
        revalidatePath('/dashboard');
        return { success: true, message: 'Department deleted' };
    } catch (err) {
        console.error('Error deleting department:', err);
        return { success: false, error: 'Failed to delete department' };
    }
}

export async function changeDepartmentAction(prevState: any, formData: FormData) {
    const session = await getSession();
    if (!session?.user || session.user.role !== 'superadmin') {
        return { error: 'Unauthorized', success: false };
    }

    const requirementId = Number(formData.get('requirementId'));
    const departmentId = formData.get('departmentId') ? Number(formData.get('departmentId')) : null;

    if (!requirementId) {
        return { error: 'Issue ID missing', success: false };
    }

    try {
        const { requirements } = await import('@/db/schema');
        await db.update(requirements)
            .set({ departmentId })
            .where(eq(requirements.id, requirementId));

        revalidatePath('/dashboard');
        return { success: true, message: 'Department updated' };
    } catch (err) {
        console.error('Error changing department:', err);
        return { error: 'Update failed', success: false };
    }
}
