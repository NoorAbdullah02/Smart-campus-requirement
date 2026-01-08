'use client';

import { useActionState } from 'react';
import { assignRequirementAction } from '@/actions/admin';

// Note: In Next.js 15, useFormState is replaced/aliased by useActionState from react.
// If typical useFormState is from 'react-dom', checks version.
// Using explicit any for state to avoid complex typing for now.

const initialState = {
    message: '',
    error: '',
};

export default function AssignStaffForm({ requirementId, staff }: { requirementId: number, staff: any[] }) {
    const [state, action, isPending] = useActionState(assignRequirementAction as any, initialState);

    return (
        <form action={action} className="flex flex-col gap-2">
            <input type="hidden" name="requirementId" value={requirementId} />
            <select
                name="staffId"
                className="block w-full text-xs font-bold text-gray-900 border-gray-200 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 bg-gray-50/50 backdrop-blur-sm transition-all shadow-sm"
                defaultValue={0}
                onChange={(e) => {
                    const form = e.target.form;
                    if (form) form.requestSubmit();
                }}
            >
                <option value={0} className="font-bold text-gray-400">-- SELECT STAFF --</option>
                <option value="null" className="font-black text-red-500 italic">!! UNASSIGN / CLEAR !!</option>
                {staff.map((s) => (
                    <option key={s.id} value={s.id} className="font-medium text-gray-900">
                        {s.name} ({s.role})
                    </option>
                ))}
            </select>
            {state?.error && <p className="text-[10px] text-red-500 font-bold animate-pulse">{state.error}</p>}
        </form>
    );
}
