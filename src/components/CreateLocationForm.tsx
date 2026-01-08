'use client';

import { useFormState } from 'react-dom';
import { createLocationAction } from '@/actions/admin';

const initialState = {
    message: '',
    error: '',
};

function SubmitButton() {
    return (
        <button
            type="submit"
            className="ml-3 inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none"
        >
            Generate QR
        </button>
    );
}

export default function CreateLocationForm() {
    const [state, formAction] = useFormState(createLocationAction, initialState);

    return (
        <div className="bg-white shadow px-4 py-5 sm:rounded-lg sm:p-6">
            <h3 className="text-lg font-medium leading-6 text-gray-900 mb-4">Add New Location</h3>
            <form action={formAction} className="space-y-6">
                <div className="grid grid-cols-6 gap-6">
                    <div className="col-span-6 sm:col-span-3">
                        <label className="block text-sm font-medium text-gray-700">Display Name</label>
                        <input name="name" type="text" required placeholder="e.g. Computer Lab 1" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
                    </div>
                    <div className="col-span-6 sm:col-span-3">
                        <label className="block text-sm font-medium text-gray-700">Building</label>
                        <input name="building" type="text" required placeholder="Academic Block A" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
                    </div>
                    <div className="col-span-6 sm:col-span-3">
                        <label className="block text-sm font-medium text-gray-700">Floor</label>
                        <input name="floor" type="text" required placeholder="2nd Floor" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
                    </div>
                    <div className="col-span-6 sm:col-span-3">
                        <label className="block text-sm font-medium text-gray-700">Room Number</label>
                        <input name="roomNumber" type="text" required placeholder="204" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2" />
                    </div>
                </div>

                {state?.error && <p className="text-red-500 text-sm">{state.error}</p>}
                {state?.message && <p className="text-green-500 text-sm">{state.message}</p>}

                <div className="flex justify-end">
                    <SubmitButton />
                </div>
            </form>
        </div>
    );
}
