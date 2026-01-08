'use client';

import { useChat } from '@ai-sdk/react';
import { useState } from 'react';
import { MessageCircle, X, Send, Cpu } from 'lucide-react';

export default function Chatbot() {
    const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat() as any;
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="fixed bottom-8 right-8 z-[100]">
            {!isOpen && (
                <button
                    onClick={() => setIsOpen(true)}
                    className="group relative w-16 h-16 bg-gradient-to-br from-indigo-600 to-purple-700 rounded-3xl shadow-[0_20px_40px_-10px_rgba(79,70,229,0.5)] flex items-center justify-center transition-all hover:scale-110 active:scale-95"
                >
                    <div className="absolute inset-0 bg-white/20 rounded-3xl animate-ping group-hover:scale-110 transition-transform"></div>
                    <Cpu className="text-white h-7 w-7 relative z-10 transition-transform group-hover:rotate-12" />
                </button>
            )}

            {isOpen && (
                <div className="glass-dark rounded-[40px] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] w-[360px] md:w-[420px] h-[600px] flex flex-col border border-white/5 overflow-hidden animate-fade-in backdrop-blur-3xl">
                    {/* Header */}
                    <div className="bg-gradient-to-r from-indigo-600 to-purple-700 p-6 flex justify-between items-center">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-md">
                                <Cpu className="text-white h-5 w-5" />
                            </div>
                            <div>
                                <h3 className="text-white font-black tracking-tighter text-sm uppercase">Campus Core AI</h3>
                                <div className="flex items-center gap-1.5">
                                    <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></div>
                                    <span className="text-[10px] text-indigo-200 font-bold uppercase tracking-widest">Neural Link Active</span>
                                </div>
                            </div>
                        </div>
                        <button onClick={() => setIsOpen(false)} className="text-white/50 hover:text-white transition-colors bg-white/10 p-2 rounded-xl">
                            <X className="h-5 w-5" />
                        </button>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 p-6 overflow-y-auto space-y-6 scrollbar-hide">
                        {messages.length === 0 && (
                            <div className="py-12 text-center space-y-4">
                                <div className="text-4xl">🤖</div>
                                <h4 className="text-white font-black text-xl tracking-tighter">Ready for Instruction.</h4>
                                <p className="text-indigo-300/60 text-xs font-medium leading-relaxed max-w-[200px] mx-auto">
                                    I am your direct interface to campus operations. Report issues via natural language or query ticket status.
                                </p>
                            </div>
                        )}
                        {messages.map((m: any) => (
                            <div
                                key={m.id}
                                className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}
                            >
                                <div
                                    className={`max-w-[85%] rounded-[24px] px-5 py-4 text-sm font-medium leading-relaxed ${m.role === 'user'
                                        ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-900/20 rounded-tr-none'
                                        : 'bg-white/5 text-indigo-50 border border-white/5 rounded-tl-none backdrop-blur-md'
                                        }`}
                                >
                                    <div className="text-[8px] font-black uppercase tracking-[0.2em] mb-2 opacity-40">
                                        {m.role === 'user' ? 'Transmission_Sent' : 'Core_Response'}
                                    </div>
                                    {m.content}
                                </div>
                            </div>
                        ))}
                        {isLoading && (
                            <div className="flex justify-start animate-pulse">
                                <div className="bg-white/5 border border-white/5 rounded-[24px] rounded-tl-none p-5 text-sm text-indigo-300 font-black italic flex gap-2 items-center">
                                    <div className="flex gap-1">
                                        <div className="w-1 h-1 bg-indigo-400 rounded-full animate-bounce"></div>
                                        <div className="w-1 h-1 bg-indigo-400 rounded-full animate-bounce delay-100"></div>
                                        <div className="w-1 h-1 bg-indigo-400 rounded-full animate-bounce delay-200"></div>
                                    </div>
                                    Decoding Stream...
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Input */}
                    <form onSubmit={handleSubmit} className="p-6 bg-black/20 border-t border-white/5 flex gap-3">
                        <input
                            className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-sm font-black text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder:text-indigo-300/30 transition-all backdrop-blur-md"
                            value={input}
                            onChange={handleInputChange}
                            placeholder="Interface commands here..."
                        />
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="bg-indigo-600 text-white rounded-2xl p-4 hover:bg-indigo-700 disabled:opacity-50 transition-all active:scale-90 shadow-xl shadow-indigo-900/30"
                        >
                            <Send className="h-5 w-5" />
                        </button>
                    </form>
                </div>
            )}
        </div>
    );
}
