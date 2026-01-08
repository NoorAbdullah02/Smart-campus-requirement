'use client';

import { useActionState, useState } from 'react';
import { submitRequirementAction } from '@/actions/requirement';
import ImageUpload from '@/components/ImageUpload';
import SubmitButton from '@/components/SubmitButton';

const initialState = {
    error: '',
};

export default function ManualSubmitForm({ departments, ikConfig }: { departments: any[], ikConfig: { publicKey: string, urlEndpoint: string } }) {
    const [state, formAction, isPending] = useActionState(submitRequirementAction as any, initialState);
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
        <form action={formAction} className="space-y-8 animate-fade-in">
            <div className="space-y-6">
                <div className="space-y-2">
                    <label className="text-[10px] font-black text-indigo-600 uppercase tracking-widest ml-1">Issue Title</label>
                    <input
                        name="title"
                        required
                        placeholder="Brief title of the issue"
                        className="w-full px-6 py-4 bg-white/40 border border-white/60 rounded-2xl focus:ring-8 focus:ring-indigo-500/5 focus:border-indigo-500 outline-none transition-all font-bold text-gray-900 placeholder:text-gray-400 backdrop-blur-sm"
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-[10px] font-black text-indigo-600 uppercase tracking-widest ml-1">Comprehensive Description</label>
                    <textarea
                        name="description"
                        required
                        rows={4}
                        placeholder="Detailed explanation of the situation..."
                        className="w-full px-6 py-4 bg-white/40 border border-white/60 rounded-2xl focus:ring-8 focus:ring-indigo-500/5 focus:border-indigo-500 outline-none transition-all font-bold text-gray-900 placeholder:text-gray-400 backdrop-blur-sm resize-none"
                    />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-indigo-600 uppercase tracking-widest ml-1">Domain Classification</label>
                        <select
                            name="category"
                            className="w-full px-6 py-4 bg-white/40 border border-white/60 rounded-2xl focus:ring-8 focus:ring-indigo-500/5 focus:border-indigo-500 outline-none transition-all font-bold text-gray-900 backdrop-blur-sm appearance-none cursor-pointer"
                        >
                            <option value="IT">Network & IT</option>
                            <option value="Hostel">Residential / Hostel</option>
                            <option value="Lab">Scientific Labs</option>
                            <option value="Library">Library Archives</option>
                            <option value="Transport">Fleet & Transport</option>
                            <option value="Facility">Facility Maintenance</option>
                        </select>
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-indigo-600 uppercase tracking-widest ml-1">Urgency Level</label>
                        <select
                            name="priority"
                            className="w-full px-6 py-4 bg-white/40 border border-white/60 rounded-2xl focus:ring-8 focus:ring-indigo-500/5 focus:border-indigo-500 outline-none transition-all font-bold text-gray-900 backdrop-blur-sm appearance-none cursor-pointer"
                        >
                            <option value="Low">Low (Routine)</option>
                            <option value="Medium" selected>Medium (Standard)</option>
                            <option value="High">High (Urgent)</option>
                            <option value="Emergency">Emergency (Immediate)</option>
                        </select>
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-[10px] font-black text-indigo-600 uppercase tracking-widest ml-1">Localized Position</label>
                    <input
                        name="manualLocation"
                        placeholder="Building, Floor, Wing, Room No"
                        required
                        className="w-full px-6 py-4 bg-white/40 border border-white/60 rounded-2xl focus:ring-8 focus:ring-indigo-500/5 focus:border-indigo-500 outline-none transition-all font-bold text-gray-900 placeholder:text-gray-400 backdrop-blur-sm"
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-[10px] font-black text-indigo-600 uppercase tracking-widest ml-1">Designated Division (Required)</label>
                    <select
                        name="departmentId"
                        required
                        className="w-full px-6 py-4 bg-white/40 border border-white/60 rounded-2xl focus:ring-8 focus:ring-indigo-500/5 focus:border-indigo-500 outline-none transition-all font-bold text-gray-900 backdrop-blur-sm appearance-none cursor-pointer"
                    >
                        <option value="">Select Target Division...</option>
                        {departments.map(dept => (
                            <option key={dept.id} value={dept.id}>{dept.name}</option>
                        ))}
                    </select>
                </div>

                <div className="p-8 border-2 border-dashed border-indigo-100 rounded-[32px] bg-indigo-50/30 space-y-4">
                    <div className="flex items-center justify-between mb-4">
                        <label className="text-[10px] font-black text-indigo-600 uppercase tracking-widest ml-1 text-center w-full">Visual Evidence Upload</label>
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
                                    <img src={src} alt="Uploaded" className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                        <div className="w-8 h-8 rounded-full bg-white/90 flex items-center justify-center text-xs">✓</div>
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
                <SubmitButton isPending={isPending} text="Broadcasting Report" pendingText="Transmitting Data..." />
            </div>
        </form>
    );
}
