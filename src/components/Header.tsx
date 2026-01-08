import Link from 'next/link';
import { getSession, logout } from '@/lib/auth';
import { redirect } from 'next/navigation';

export default async function Header() {
    const session = await getSession();
    const user = session?.user;

    return (
        <nav className="fixed top-6 left-1/2 -translate-x-1/2 w-[95%] max-w-7xl z-50">
            <div className="glass-dark border-white/5 shadow-2xl rounded-[32px] px-8 py-4 flex justify-between items-center backdrop-blur-3xl">
                <div className="flex items-center gap-6">
                    <Link href="/" className="group flex items-center gap-3">
                        <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-black text-lg italic transition-transform group-hover:rotate-12">S</div>
                        <div className="hidden sm:block">
                            <h1 className="text-white font-black tracking-tighter text-sm leading-tight">SmartCampus</h1>
                            <p className="text-indigo-400 text-[8px] uppercase font-black tracking-widest leading-none">v2.0 Premium</p>
                        </div>
                    </Link>
                </div>

                <div className="flex items-center gap-4 sm:gap-8">
                    {user ? (
                        <>
                            <div className="hidden md:flex items-center gap-4 border-r border-white/10 pr-6 mr-2">
                                <Link href="/dashboard" className="text-white font-black text-xs uppercase tracking-widest hover:text-indigo-400 transition-colors">Console</Link>
                                <Link href="/submit/manual" className="text-white font-black text-xs uppercase tracking-widest hover:text-indigo-400 transition-colors">Report</Link>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="text-right hidden sm:flex flex-col items-end">
                                    <span className="text-white font-black text-[10px] tracking-tight truncate max-w-[100px]">{user.name}</span>
                                    <span className="text-[8px] font-black text-indigo-400 uppercase tracking-widest">{user.role}</span>
                                </div>
                                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 border border-white/20 flex items-center justify-center text-white font-black text-[10px]">
                                    {user.name[0]}
                                </div>
                                <form action={async () => {
                                    'use server';
                                    await logout();
                                    redirect('/login');
                                }}>
                                    <button type="submit" className="text-gray-400 hover:text-white transition-colors">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
                                    </button>
                                </form>
                            </div>
                        </>
                    ) : (
                        <div className="flex items-center gap-4">
                            <Link href="/login" className="text-white font-black text-xs uppercase tracking-widest hover:text-indigo-400 transition-colors">Login</Link>
                            <Link href="/register" className="px-6 py-2 bg-indigo-600 text-white font-black text-xs uppercase tracking-widest rounded-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-900/40 active:scale-95">
                                Join Grid
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
}
