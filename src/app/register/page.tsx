'use client';

import { registerAction } from "@/actions/auth";
import SubmitButton from "@/components/SubmitButton";
import Link from "next/link";
import { useActionState } from "react";

const initialState = {
    error: "",
};

export default function RegisterPage() {
    const [state, formAction, isPending] = useActionState(registerAction as any, initialState);

    return (
        <div className="min-h-screen flex items-center justify-center p-6 relative z-10 transition-all">
            <div className="w-full max-w-lg animate-fade-in">
                <div className="glass rounded-[32px] md:rounded-[48px] p-8 md:p-12 shadow-2xl border-white/40">
                    <div className="mb-10 text-center">
                        <Link href="/" className="inline-block group transition-transform hover:scale-105 active:scale-95">
                            <div className="w-16 h-16 bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl shadow-xl flex items-center justify-center text-white font-black text-2xl mx-auto mb-6 italic transform rotate-3 group-hover:rotate-0 transition-transform">S</div>
                        </Link>
                        <h1 className="text-3xl font-black text-gray-900 tracking-tighter leading-tight">Create Smart Identity</h1>
                        <p className="text-gray-500 font-bold text-[10px] sm:text-xs mt-2 uppercase tracking-[0.2em] opacity-60">Citizen Registration Portal</p>
                    </div>

                    <form action={formAction} className="space-y-5">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-indigo-600 uppercase tracking-widest ml-1">Full Legal Name</label>
                            <input
                                type="text"
                                name="name"
                                required
                                autoComplete="name"
                                className="w-full px-6 py-4 bg-white/40 border border-white/50 rounded-2xl focus:ring-8 focus:ring-indigo-500/5 focus:border-indigo-500 outline-none transition-all font-bold text-gray-900 placeholder:text-gray-400 backdrop-blur-sm"
                                placeholder="John Doe"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-indigo-600 uppercase tracking-widest ml-1">Campus Email</label>
                            <input
                                type="email"
                                name="email"
                                required
                                autoComplete="email"
                                className="w-full px-6 py-4 bg-white/40 border border-white/50 rounded-2xl focus:ring-8 focus:ring-indigo-500/5 focus:border-indigo-500 outline-none transition-all font-bold text-gray-900 placeholder:text-gray-400 backdrop-blur-sm"
                                placeholder="name@campus.edu"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-indigo-600 uppercase tracking-widest ml-1">Security Key (Password)</label>
                            <input
                                type="password"
                                name="password"
                                required
                                autoComplete="new-password"
                                className="w-full px-6 py-4 bg-white/40 border border-white/50 rounded-2xl focus:ring-8 focus:ring-indigo-500/5 focus:border-indigo-500 outline-none transition-all font-bold text-gray-900 placeholder:text-gray-400 backdrop-blur-sm"
                                placeholder="••••••••"
                            />
                        </div>

                        {state?.error && (
                            <div className="p-4 bg-red-50/80 border border-red-100 rounded-2xl text-red-600 text-xs font-bold flex items-center gap-3 animate-shake">
                                <span className="text-xl">⚠️</span> {state.error}
                            </div>
                        )}

                        <div className="pt-4">
                            <SubmitButton isPending={isPending} text="Initialize Identity" />
                        </div>
                    </form>

                    <div className="mt-10 pt-8 border-t border-gray-100 flex flex-col items-center gap-4">
                        <p className="text-gray-400 font-bold text-xs">
                            Already identified?{" "}
                            <Link href="/login" className="text-indigo-600 hover:text-purple-600 transition-all font-black hover:underline decoration-2 underline-offset-4">
                                Login Here
                            </Link>
                        </p>
                        <Link href="/" className="flex items-center gap-2 text-gray-300 font-black text-[10px] uppercase tracking-widest hover:text-gray-600 transition-colors group">
                            <span className="group-hover:-translate-x-1 transition-transform">←</span> Back to center
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
