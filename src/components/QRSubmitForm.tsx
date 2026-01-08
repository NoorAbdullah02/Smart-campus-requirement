'use client';

import { useActionState, useState } from 'react';
import { submitQRRequirementAction } from '@/actions/requirement';
import ImageUpload from '@/components/ImageUpload';
import SubmitButton from '@/components/SubmitButton';

const initialState = {
    error: '',
};

interface QRSubmitFormProps {
    locationId: number;
    ikConfig: { publicKey: string, urlEndpoint: string };
    departments: any[];
}

export default function QRSubmitForm({ locationId, ikConfig, departments }: QRSubmitFormProps) {
    const [state, formAction, isPending] = useActionState(submitQRRequirementAction as any, initialState);
    const [uploadedImages, setUploadedImages] = useState<string[]>([]);
    const [uploadError, setUploadError] = useState<string | null>(null);

    const handleUploadSuccess = (res: any) => {
        setUploadedImages([...uploadedImages, res.url]);
        setUploadError(null);
    };

    const handleUploadError = (err: any) => {
        console.error(err);
        setUploadError('Image upload failed. Please try again.');
    };

    return (
        <form action={formAction} className="space-y-8 animate-fade-in text-left">
            <input type="hidden" name="locationId" value={locationId} />

            <div className="space-y-6">
                <div className="space-y-2">
                    <label className="text-[10px] font-black text-indigo-600 uppercase tracking-widest ml-1">Issue Focus</label>
                    <input
                        name="title"
                        required
                        placeholder="What's the situation?"
                        className="w-full px-6 py-4 bg-white/40 border border-white/60 rounded-2xl focus:ring-8 focus:ring-indigo-500/5 focus:border-indigo-500 outline-none transition-all font-bold text-gray-900 placeholder:text-gray-400 backdrop-blur-sm"
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-[10px] font-black text-indigo-600 uppercase tracking-widest ml-1">Observational Details</label>
                    <textarea
                        name="description"
                        required
                        rows={4}
                        placeholder="Provide deep context for the maintenance team..."
                        className="w-full px-6 py-4 bg-white/40 border border-white/60 rounded-2xl focus:ring-8 focus:ring-indigo-500/5 focus:border-indigo-500 outline-none transition-all font-bold text-gray-900 placeholder:text-gray-400 backdrop-blur-sm resize-none"
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-[10px] font-black text-indigo-600 uppercase tracking-widest ml-1">Division Oversight (Required)</label>
                    <select
                        name="departmentId"
                        required
                        className="w-full px-6 py-4 bg-white/40 border border-white/60 rounded-2xl focus:ring-8 focus:ring-indigo-500/5 focus:border-indigo-500 outline-none transition-all font-bold text-gray-900 backdrop-blur-sm appearance-none cursor-pointer"
                    >
                        <option value="">Select Division for Routing...</option>
                        {departments.map((dept) => (
                            <option key={dept.id} value={dept.id}>{dept.name}</option>
                        ))}
                    </select>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-indigo-600 uppercase tracking-widest ml-1">Category</label>
                        <select
                            name="category"
                            className="w-full px-6 py-4 bg-white/40 border border-white/60 rounded-2xl focus:ring-8 focus:ring-indigo-500/5 focus:border-indigo-500 outline-none transition-all font-bold text-gray-900 backdrop-blur-sm appearance-none cursor-pointer"
                        >
                            <option value="IT">Systems & Network</option>
                            <option value="Hostel">Living Quarters</option>
                            <option value="Lab">Research Facility</option>
                            <option value="Library">Knowledge Center</option>
                            <option value="Transport">Mobility</option>
                            <option value="Facility" selected>General Facility</option>
                        </select>
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-indigo-600 uppercase tracking-widest ml-1">Priority Matrix</label>
                        <select
                            name="priority"
                            className="w-full px-6 py-4 bg-white/40 border border-white/60 rounded-2xl focus:ring-8 focus:ring-indigo-500/5 focus:border-indigo-500 outline-none transition-all font-bold text-gray-900 backdrop-blur-sm appearance-none cursor-pointer"
                        >
                            <option value="Low">Low (Non-critical)</option>
                            <option value="Medium" selected>Medium (Standard)</option>
                            <option value="High">High (Serious)</option>
                            <option value="Emergency">Level 1 (Immediate Danger)</option>
                        </select>
                    </div>
                </div>

                <div className="p-8 border-2 border-dashed border-indigo-100 rounded-[32px] bg-indigo-50/30 space-y-4">
                    <div className="flex items-center justify-between mb-4">
                        <label className="text-[10px] font-black text-indigo-600 uppercase tracking-widest ml-1 text-center w-full">Photographic Evidence</label>
                    </div>
                    <ImageUpload
                        onSuccess={handleUploadSuccess}
                        onError={handleUploadError}
                        publicKey={ikConfig.publicKey}
                        urlEndpoint={ikConfig.urlEndpoint}
                    />
                    {uploadError && <p className="text-red-500 text-[10px] font-black uppercase text-center">{uploadError}</p>}

                    <input type="hidden" name="imageUrls" value={JSON.stringify(uploadedImages)} />

                    {uploadedImages.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-3 justify-center">
                            {uploadedImages.map((src, idx) => (
                                <div key={idx} className="relative group overflow-hidden rounded-2xl w-24 h-24 shadow-xl">
                                    <img src={src} alt="Evidence" className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                        <div className="w-8 h-8 rounded-full bg-white/90 flex items-center justify-center text-xs text-indigo-600 font-bold">✓</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {state?.error && (
                <div className="p-4 bg-red-50/80 border border-red-100 rounded-2xl text-red-600 text-xs font-bold flex items-center gap-3 animate-shake">
                    <span className="text-xl">⚠️</span> {state.error}
                </div>
            )}

            <div className="pt-4">
                <SubmitButton isPending={isPending} text="Transmit Discovery" pendingText="Syncing with Terminal..." />
            </div>
        </form>
    );
}
