'use client';

import { useActionState } from 'react';
import { changeDepartmentAction } from '@/actions/superadmin';

const initialState = {
    success: false,
    error: '',
    message: ''
};

export default function ChangeDepartmentForm({ requirementId, departments, currentDeptId }: { requirementId: number, departments: any[], currentDeptId: number | null }) {
    const [state, action, isPending] = useActionState(changeDepartmentAction as any, initialState);

    return (
        <form action={action} className="flex space-x-2 items-center">
            <input type="hidden" name="requirementId" value={requirementId} />
            <select
                name="departmentId"
                defaultValue={currentDeptId || ''}
                className="text-xs border rounded p-1"
                disabled={isPending}
            >
                <option value="">-- All / General --</option>
                {departments.map(dept => (
                    <option key={dept.id} value={dept.id}>{dept.name}</option>
                ))}
            </select>
            <button type="submit" disabled={isPending} className="text-indigo-600 hover:text-indigo-900 text-xs font-medium disabled:opacity-50">
                {isPending ? '...' : 'Move'}
            </button>
            {state?.error && <span className="text-[10px] text-red-500">{state.error}</span>}
        </form>
    );
}
