'use client';

import { useActionState, useEffect, useState } from 'react';
import { createDepartmentAdminAction } from '@/actions/superadmin';
import SubmitButton from './SubmitButton';
import { X, ShieldCheck, UserPlus, Key } from 'lucide-react';

const initialState = {
    success: false,
    error: '',
    message: '',
    createdUser: null as { email: string; password: string; } | null
};

export default function CreateDeptAdminForm({ departments }: { departments: any[] }) {
    const [state, action, isPending] = useActionState(createDepartmentAdminAction as any, initialState);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        if (state?.success) {
            // Success view is handled separately now
        }
    }, [state]);

    return (
        <>
            <button
                onClick={() => setOpen(true)}
                className="group relative px-6 py-2 bg-white text-indigo-600 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-gray-50 transition-all shadow-xl hover:-translate-y-1 active:scale-95 flex items-center gap-2"
            >
                <UserPlus size={14} className="group-hover:rotate-12 transition-transform" />
                <span>Create Admin</span>
            </button>

            {open && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 animate-fade-in group">
                    <div className="absolute inset-0 bg-indigo-950/60 backdrop-blur-xl" onClick={() => !isPending && setOpen(false)}></div>

                    <div className="relative glass-dark border-white/10 rounded-[40px] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] w-full max-w-lg overflow-hidden backdrop-blur-3xl transform transition-all">
                        {state?.success && state?.createdUser ? (
                            <div className="p-12 text-center space-y-8 animate-fade-in">
                                <div className="w-20 h-20 bg-emerald-500 rounded-3xl mx-auto flex items-center justify-center shadow-2xl shadow-emerald-500/20">
                                    <ShieldCheck className="text-white w-10 h-10" />
                                </div>
                                <div className="space-y-2">
                                    <h3 className="text-2xl font-black text-white tracking-tighter italic uppercase">Identity Initialized</h3>
                                    <p className="text-emerald-400 text-xs font-black uppercase tracking-widest">Secure Access Protocol Enabled</p>
                                </div>

                                <div className="space-y-4 text-left">
                                    <div className="glass border-white/5 p-6 rounded-3xl space-y-4">
                                        <div className="space-y-1">
                                            <div className="text-[8px] font-black text-indigo-400 uppercase tracking-[0.2em]">Signal Terminal</div>
                                            <div className="text-sm font-black text-white select-all">{state.createdUser.email}</div>
                                        </div>
                                        <div className="h-px bg-white/5"></div>
                                        <div className="space-y-1">
                                            <div className="text-[8px] font-black text-indigo-400 uppercase tracking-[0.2em]">Access Passkey</div>
                                            <div className="text-lg font-mono font-black text-emerald-400 tracking-widest select-all">{state.createdUser.password}</div>
                                        </div>
                                    </div>
                                    <p className="text-[10px] text-white/30 font-bold italic text-center">⚠️ This credentials payload will only be displayed once.</p>
                                </div>

                                <button
                                    onClick={() => { setOpen(false); window.location.reload(); }}
                                    className="w-full py-4 bg-indigo-600 rounded-2xl text-white font-black text-sm uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-900/40"
                                >
                                    Seal & Close
                                </button>
                            </div>
                        ) : (
                            <>
                                <div className="bg-gradient-to-r from-indigo-600 to-purple-700 p-8 flex justify-between items-center">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-md">
                                            <UserPlus className="text-white" />
                                        </div>
                                        <div>
                                            <h3 className="text-white font-black tracking-tighter text-lg uppercase leading-none">Admin Node</h3>
                                            <p className="text-indigo-200 text-[10px] font-black uppercase tracking-widest mt-1">Authority Initialization</p>
                                        </div>
                                    </div>
                                    <button onClick={() => !isPending && setOpen(false)} className="text-white/40 hover:text-white transition-colors bg-white/10 p-2 rounded-xl">
                                        <X size={20} />
                                    </button>
                                </div>

                                <form action={action} className="p-10 space-y-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-indigo-400 uppercase tracking-widest ml-1">Identity Name</label>
                                        <input
                                            type="text"
                                            name="name"
                                            required
                                            className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all font-black text-white placeholder:text-white/10"
                                            placeholder="John Doe"
                                        />
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black text-indigo-400 uppercase tracking-widest ml-1">Terminal ID (Email)</label>
                                            <input
                                                type="email"
                                                name="email"
                                                required
                                                className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all font-black text-white placeholder:text-white/10"
                                                placeholder="admin@campus.edu"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black text-indigo-400 uppercase tracking-widest ml-1">Access Key</label>
                                            <input
                                                type="password"
                                                name="password"
                                                required
                                                className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all font-black text-white placeholder:text-white/10"
                                                placeholder="••••••••"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-indigo-400 uppercase tracking-widest ml-1">Jurisdictional Node</label>
                                        <select
                                            name="departmentId"
                                            required
                                            className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all font-black text-white"
                                        >
                                            <option value="" className="bg-slate-900">Select Division...</option>
                                            {departments.map((dept) => (
                                                <option key={dept.id} value={dept.id} className="bg-slate-900">{dept.name}</option>
                                            ))}
                                        </select>
                                    </div>

                                    {state?.error && (
                                        <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-500 text-[10px] font-black uppercase tracking-widest animate-shake">
                                            {state.error}
                                        </div>
                                    )}

                                    <SubmitButton isPending={isPending} text="Initialize Admin" pendingText="Deploying..." />
                                </form>
                            </>
                        )}
                    </div>
                </div>
            )}
        </>
    );
}
