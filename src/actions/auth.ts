'use server';

import { db } from '@/db';
import { users } from '@/db/schema';
import { encrypt, hashPassword, comparePassword } from '@/lib/auth';
import { eq } from 'drizzle-orm';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export async function loginAction(prevState: any, formData: FormData) {
    const email = (formData.get('email') as string).toLowerCase().trim();
    const password = formData.get('password') as string;

    if (!email || !password) {
        return { success: false, error: 'Please enter email and password.' };
    }

    let shouldRedirect = false;

    try {
        const user = await db.query.users.findFirst({
            where: eq(users.email, email),
        });

        // Superadmin Override
        if (email === 'superadmin@smartcampus.com' && password === 'supersecret123') {
            const expires = new Date(Date.now() + 24 * 60 * 60 * 1000);
            const session = await encrypt({
                user: { id: 0, email, role: 'superadmin', name: 'Super Admin' },
                expires
            });
            (await cookies()).set('session', session, { expires, httpOnly: true });
            shouldRedirect = true;
        } else {
            if (!user) {
                console.log(`[LOGIN] User not found: ${email}`);
                return { success: false, error: 'Invalid credentials.' };
            }

            const passwordsMatch = await comparePassword(password, user.password);
            if (!passwordsMatch) {
                console.log(`[LOGIN] Password mismatch for: ${email}`);
                return { success: false, error: 'Invalid credentials.' };
            }

            // Create session
            const expires = new Date(Date.now() + 24 * 60 * 60 * 1000);
            const session = await encrypt({
                user: {
                    id: user.id,
                    email: user.email,
                    role: user.role,
                    name: user.name,
                    departmentId: user.departmentId
                },
                expires
            });

            (await cookies()).set('session', session, { expires, httpOnly: true });
            shouldRedirect = true;
        }
    } catch (error) {
        console.error('Login error:', error);
        return { success: false, error: 'Something went wrong.' };
    }

    if (shouldRedirect) {
        redirect('/dashboard');
    }
}

export async function registerAction(prevState: any, formData: FormData) {
    // Simplify for now: Just basic registration logic
    const name = (formData.get('name') as string).trim();
    const email = (formData.get('email') as string).toLowerCase().trim();
    const password = formData.get('password') as string;

    if (!email || !password || !name) {
        return { success: false, error: 'Missing fields' };
    }

    // Check if exists
    const existingUser = await db.query.users.findFirst({
        where: eq(users.email, email),
    });

    if (existingUser) {
        return { success: false, error: 'User already exists' };
    }

    try {
        const hashedPassword = await hashPassword(password);

        await db.insert(users).values({
            name,
            email,
            password: hashedPassword,
            role: 'student', // Default
        });
    } catch (err: any) {
        console.error('Registration error:', err);
        return { success: false, error: 'Registration failed. Try again.' };
    }

    redirect('/login');
}
