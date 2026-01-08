'use client';

import { deleteRequirementAction } from '@/actions/requirement';
import { useTransition } from 'react';
import { Trash2 } from 'lucide-react';

export default function DeleteRequirementButton({ requirementId, className = "" }: { requirementId: number, className?: string }) {
    const [isPending, startTransition] = useTransition();

    const handleDelete = async () => {
        if (confirm('Are you sure you want to neutralized this signal? This action cannot be undone.')) {
            startTransition(async () => {
                const res = await deleteRequirementAction(requirementId);
                if (res?.error) {
                    alert(res.error);
                }
            });
        }
    };

    return (
        <button
            onClick={handleDelete}
            disabled={isPending}
            className={`group flex items-center justify-center p-2 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 hover:bg-red-500 hover:text-white transition-all active:scale-90 disabled:opacity-30 disabled:grayscale ${className}`}
            title="Neutralize Signal"
        >
            {isPending ? (
                <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
            ) : (
                <Trash2 size={16} className="group-hover:rotate-6 transition-transform" />
            )}
        </button>
    );
}
