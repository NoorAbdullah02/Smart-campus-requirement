import { db } from '@/db';
import { requirements } from '@/db/schema';
import { desc, eq } from 'drizzle-orm';
import Link from 'next/link';
import DeleteRequirementButton from '../DeleteRequirementButton';

export default async function StudentDashboard({ userId }: { userId: number }) {
    const myRequirements = await db.query.requirements.findMany({
        where: eq(requirements.userId, userId),
        orderBy: [desc(requirements.createdAt)],
        with: {
            location: true,
            images: true,
        }
    });

    const getStatusConfig = (status: string) => {
        switch (status) {
            case 'Completed': return { color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-100', progress: 'w-full' };
            case 'In_Progress': return { color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-100', progress: 'w-2/3' };
            case 'Assigned': return { color: 'text-indigo-600', bg: 'bg-indigo-50', border: 'border-indigo-100', progress: 'w-1/3' };
            default: return { color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-100', progress: 'w-1/6' };
        }
    };

    return (
        <div className="space-y-12 pb-20 animate-fade-in">
            {/* Action Header */}
            <div className="relative group overflow-hidden rounded-[40px] shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-800 transition-transform group-hover:scale-105 duration-700"></div>
                <div className="relative z-10 p-10 md:p-16 flex flex-col md:flex-row justify-between items-center gap-10">
                    <div className="space-y-4 max-w-xl text-center md:text-left">
                        <div className="inline-block px-4 py-1 bg-white/10 rounded-full text-[10px] font-black text-white uppercase tracking-[0.2em]">Operational Status: Active</div>
                        <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter leading-none">Your Campus <br /><span className="opacity-50">Impact Stream.</span></h2>
                        <p className="text-indigo-100/80 font-bold text-sm md:text-base leading-relaxed">
                            Every report you submit powers our AI-driven resolution matrix. Track your contributions to campus excellence in real-time.
                        </p>
                    </div>
                    <div>
                        <Link href="/submit/manual" className="group/btn relative px-10 py-5 bg-white rounded-2xl text-indigo-900 font-black text-lg shadow-2xl hover:bg-indigo-50 transition-all hover:-translate-y-1 active:scale-95 flex items-center gap-3">
                            <span>Launch New Report</span>
                            <span className="transition-transform group-hover/btn:translate-x-1">→</span>
                        </Link>
                    </div>
                </div>
                {/* Decorative background visual */}
                <div className="absolute bottom-0 right-0 w-1/3 h-full bg-indigo-500/10 blur-3xl rounded-full translate-x-1/2 translate-y-1/2"></div>
            </div>

            {/* List Section */}
            <div className="space-y-10">
                <div className="flex items-center justify-between border-b border-gray-100 pb-6">
                    <h3 className="text-2xl font-black text-gray-900 tracking-tighter">Transmission Archive</h3>
                    <div className="text-xs font-black text-gray-400 uppercase tracking-widest">{myRequirements.length} active reports detected</div>
                </div>

                {myRequirements.length === 0 ? (
                    <div className="glass rounded-[40px] py-32 text-center border-dashed border-2 border-gray-100">
                        <div className="text-6xl mb-6 grayscale opacity-20">📡</div>
                        <h4 className="text-2xl font-black text-gray-900 tracking-tighter mb-2">No Transmissions Found</h4>
                        <p className="text-gray-400 font-bold">Initiate your first report to start monitoring the campus pulse.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {myRequirements.map((req) => {
                            const cfg = getStatusConfig(req.status);
                            return (
                                <div key={req.id} className="group glass border-white/60 rounded-[32px] p-8 shadow-md hover:shadow-2xl transition-all hover:-translate-y-2 flex flex-col justify-between h-full">
                                    <div>
                                        <div className="flex justify-between items-start mb-6">
                                            <div className="flex items-center gap-3">
                                                <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-gray-50 text-gray-400 border border-gray-100">#TRANS-{req.id}</span>
                                                <DeleteRequirementButton requirementId={req.id} />
                                            </div>
                                            <div className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider ${cfg.bg} ${cfg.color} border ${cfg.border}`}>
                                                {req.status.replace('_', ' ')}
                                            </div>
                                        </div>

                                        <h4 className="text-2xl font-black text-gray-900 tracking-tighter mb-2 group-hover:text-indigo-600 transition-colors leading-tight">{req.title}</h4>
                                        <p className="text-gray-500 font-medium text-sm line-clamp-2 mb-6 opacity-70 italic">"{req.description}"</p>

                                        <div className="space-y-4 mb-8">
                                            <div className="grid grid-cols-2 gap-4">
                                                <div className="bg-gray-50/50 p-3 rounded-2xl border border-gray-100">
                                                    <div className="text-[8px] font-black text-gray-400 uppercase tracking-widest mb-1">Sector</div>
                                                    <div className="text-xs font-black text-gray-700">{req.category}</div>
                                                </div>
                                                <div className="bg-gray-50/50 p-3 rounded-2xl border border-gray-100">
                                                    <div className="text-[8px] font-black text-gray-400 uppercase tracking-widest mb-1">Priority</div>
                                                    <div className={`text-xs font-black ${req.priority === 'High' || req.priority === 'Emergency' ? 'text-red-500' : 'text-gray-700'}`}>{req.priority}</div>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-3 text-xs font-bold text-gray-500">
                                                <span className="w-8 h-8 rounded-full bg-indigo-50 flex items-center justify-center text-sm">📍</span>
                                                <span className="line-clamp-1">{req.location?.name || 'Manual Territory'}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-4 pt-6 border-t border-gray-50">
                                        <div className="flex items-center justify-between overflow-hidden">
                                            <div className="flex -space-x-3">
                                                {req.images && req.images.length > 0 ? (
                                                    req.images.map((img: any, idx: number) => (
                                                        <img
                                                            key={img.id}
                                                            className="h-10 w-10 rounded-xl border-4 border-white object-cover shadow-sm transition-transform hover:scale-110 hover:z-10"
                                                            src={img.imageUrl}
                                                            alt={`Evidence ${idx}`}
                                                        />
                                                    ))
                                                ) : (
                                                    <div className="h-10 w-10 rounded-xl bg-gray-50 border border-dashed border-gray-200 flex items-center justify-center text-[10px] font-bold text-gray-300">NO IMG</div>
                                                )}
                                            </div>
                                            <div className="text-[10px] font-black text-gray-300 uppercase tracking-tighter">
                                                Sync: {req.createdAt ? new Date(req.createdAt).toLocaleDateString() : 'UNKNOWN'}
                                            </div>
                                        </div>
                                        {/* Status Progress Bar */}
                                        <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                                            <div className={`h-full ${cfg.progress} bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-1000`}></div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}
