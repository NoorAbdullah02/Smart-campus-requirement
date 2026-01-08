import { getSession, logout } from '@/lib/auth';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import AdminDashboard from '@/components/dashboard/AdminDashboard';
import StaffDashboard from '@/components/dashboard/StaffDashboard';
import StudentDashboard from '@/components/dashboard/StudentDashboard';
import SuperAdminDashboard from '@/components/dashboard/SuperAdminDashboard';
import Chatbot from '@/components/Chatbot';

export default async function DashboardPage() {
    const session = await getSession();
    if (!session?.user) {
        redirect('/login');
    }

    const { user } = session;

    return (
        <div className="min-h-screen">
            {/* Main Content */}
            <main className="max-w-7xl mx-auto pt-40 px-6">
                <div className="animate-fade-in">
                    {user.role === 'superadmin' && <SuperAdminDashboard />}
                    {user.role === 'admin' && <AdminDashboard />}
                    {(user.role === 'staff' || user.role === 'teacher') && <StaffDashboard userId={user.id} />}
                    {user.role === 'student' && <StudentDashboard userId={user.id} />}
                </div>
            </main>
        </div>
    );
}
