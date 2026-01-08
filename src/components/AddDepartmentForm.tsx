'use client';

import { useActionState, useEffect, useState } from 'react';
import { createDepartmentAction } from '@/actions/superadmin';
import SubmitButton from './SubmitButton';
import { LayoutGrid, X, PlusCircle } from 'lucide-react';

const initialState = {
    success: false,
    error: '',
    message: ''
};

export default function AddDepartmentForm() {
    const [state, action, isPending] = useActionState(createDepartmentAction as any, initialState);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        if (state?.success) {
            setOpen(false);
        }
    }, [state]);

    return (
        <>
            <button
                onClick={() => setOpen(true)}
                className="group relative px-6 py-2 bg-indigo-600 text-white rounded-xl font-black text-xs uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-900/40 hover:-translate-y-1 active:scale-95 flex items-center gap-2"
            >
                <PlusCircle size={14} className="group-hover:rotate-90 transition-transform duration-500" />
                <span>Initialize Division</span>
            </button>

            {open && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 animate-fade-in">
                    <div className="absolute inset-0 bg-indigo-950/60 backdrop-blur-xl" onClick={() => !isPending && setOpen(false)}></div>

                    <div className="relative glass-dark border-white/10 rounded-[40px] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] w-full max-w-md overflow-hidden backdrop-blur-3xl transform transition-all">
                        <div className="bg-gradient-to-r from-emerald-600 to-teal-700 p-8 flex justify-between items-center">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-md">
                                    <LayoutGrid className="text-white" />
                                </div>
                                <div>
                                    <h3 className="text-white font-black tracking-tighter text-lg uppercase leading-none">New Division</h3>
                                    <p className="text-emerald-200 text-[10px] font-black uppercase tracking-widest mt-1">Infrastructure Expansion</p>
                                </div>
                            </div>
                            <button onClick={() => !isPending && setOpen(false)} className="text-white/40 hover:text-white transition-colors bg-white/10 p-2 rounded-xl">
                                <X size={20} />
                            </button>
                        </div>

                        <form action={action} className="p-10 space-y-8">
                            <div className="space-y-3">
                                <label className="text-[10px] font-black text-emerald-400 uppercase tracking-widest ml-1">Division Designation</label>
                                <input
                                    type="text"
                                    name="name"
                                    autoFocus
                                    placeholder="e.g. Facilities Management"
                                    className="w-full px-6 py-5 bg-white/5 border border-white/10 rounded-3xl focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all font-black text-white text-lg placeholder:text-white/5"
                                    required
                                />
                                {state?.error && <p className="text-[10px] font-black text-red-500 uppercase tracking-widest ml-1 animate-shake">{state.error}</p>}
                            </div>

                            <SubmitButton isPending={isPending} text="Initialize Node" pendingText="Syncing..." className="bg-emerald-600 hover:bg-emerald-700 shadow-emerald-900/40" />

                            <button
                                type="button"
                                onClick={() => setOpen(false)}
                                className="w-full py-4 border border-white/5 rounded-2xl text-white/30 font-black text-[10px] uppercase tracking-[0.3em] hover:text-white/60 transition-colors"
                            >
                                Abort Deployment
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}
