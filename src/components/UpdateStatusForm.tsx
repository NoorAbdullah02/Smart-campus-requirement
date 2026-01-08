'use client';

import { useActionState } from 'react';
import { updateStatusAction } from '@/actions/staff';

const initialState = {
    success: false,
    error: '',
    message: ''
};

const statuses = ['Pending', 'Assigned', 'In_Progress', 'On_Hold', 'Completed', 'Closed'];

export default function UpdateStatusForm({ requirementId, currentStatus }: { requirementId: number, currentStatus: string }) {
    const [state, formAction] = useActionState(updateStatusAction as any, initialState);

    return (
        <form action={formAction}>
            <input type="hidden" name="requirementId" value={requirementId} />
            <select
                name="status"
                className={`block w-full text-xs font-black uppercase tracking-widest border-2 rounded-xl focus:ring-4 transition-all shadow-md ${currentStatus === 'Completed' || currentStatus === 'Closed'
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-700 focus:ring-emerald-200'
                        : 'bg-indigo-50 border-indigo-200 text-indigo-700 focus:ring-indigo-200'
                    }`}
                defaultValue={currentStatus}
                onChange={(e) => {
                    const form = e.target.form;
                    if (form) form.requestSubmit();
                }}
            >
                {statuses.map((s) => (
                    <option key={s} value={s} className="font-bold uppercase tracking-widest text-gray-900 bg-white">
                        {s.replace('_', ' ')}
                    </option>
                ))}
            </select>
            {state?.error && <p className="text-[10px] text-red-500 font-bold mt-2 animate-pulse">{state.error}</p>}
        </form>
    );
}
