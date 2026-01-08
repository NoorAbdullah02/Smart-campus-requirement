import { db } from '@/db';
import { requirements } from '@/db/schema';
import { desc, eq } from 'drizzle-orm';
import UpdateStatusForm from '../UpdateStatusForm';
import DeleteRequirementButton from '../DeleteRequirementButton';

export default async function StaffDashboard({ userId }: { userId: number }) {
    const myTasks = await db.query.requirements.findMany({
        where: eq(requirements.assignedToId, userId),
        orderBy: [desc(requirements.createdAt)],
        with: {
            location: true,
            user: true,
            images: true,
        }
    });

    const getPriorityStyle = (priority: string) => {
        switch (priority) {
            case 'Emergency': return 'bg-red-500 text-white shadow-lg shadow-red-200';
            case 'High': return 'bg-orange-500 text-white shadow-lg shadow-orange-200';
            case 'Medium': return 'bg-indigo-500 text-white shadow-lg shadow-indigo-200';
            default: return 'bg-emerald-500 text-white shadow-lg shadow-emerald-200';
        }
    };

    return (
        <div className="space-y-12 pb-20 animate-fade-in">
            {/* Field Header */}
            <div className="relative group overflow-hidden rounded-[40px] shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-600 via-teal-700 to-cyan-800 transition-transform group-hover:scale-105 duration-700"></div>
                <div className="relative z-10 p-10 md:p-16 flex flex-col md:flex-row justify-between items-center gap-10">
                    <div className="space-y-4 max-w-xl text-center md:text-left">
                        <div className="inline-block px-4 py-1 bg-white/10 rounded-full text-[10px] font-black text-white uppercase tracking-[0.2em]">Operational Level: Field Ops</div>
                        <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter leading-none">Command Center <br /><span className="opacity-50">Active Duty.</span></h2>
                        <p className="text-emerald-100/80 font-bold text-sm md:text-base leading-relaxed">
                            Synchronize your field movements with the campus grid. Neutralize reported issues with precision status updates.
                        </p>
                    </div>
                    <div className="flex gap-4">
                        <div className="glass p-6 rounded-3xl text-center min-w-[120px]">
                            <div className="text-3xl font-black text-white tracking-tighter">{myTasks.filter(t => t.status !== 'Completed').length}</div>
                            <div className="text-[10px] font-black text-emerald-200 uppercase tracking-widest mt-1">Pending</div>
                        </div>
                        <div className="glass p-6 rounded-3xl text-center min-w-[120px]">
                            <div className="text-3xl font-black text-white tracking-tighter">{myTasks.filter(t => t.status === 'Completed').length}</div>
                            <div className="text-[10px] font-black text-emerald-200 uppercase tracking-widest mt-1">Neutralized</div>
                        </div>
                    </div>
                </div>
                {/* Decorative element */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            </div>

            {/* Task Grid */}
            <div className="space-y-10">
                <div className="flex items-center justify-between border-b border-gray-100 pb-6">
                    <h3 className="text-2xl font-black text-gray-900 tracking-tighter">Tactical Assignments</h3>
                    <div className="text-xs font-black text-gray-400 uppercase tracking-widest">{myTasks.length} active nodes</div>
                </div>

                {myTasks.length === 0 ? (
                    <div className="glass rounded-[40px] py-32 text-center border-dashed border-2 border-gray-100">
                        <div className="text-6xl mb-6 grayscale opacity-20">🎯</div>
                        <h4 className="text-2xl font-black text-gray-900 tracking-tighter mb-2">Queue Neutralized</h4>
                        <p className="text-gray-400 font-bold">Excellent work. Stand by for new assignments from the bridge.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {myTasks.map((req) => (
                            <div key={req.id} className="group glass border-white/60 rounded-[32px] overflow-hidden shadow-md hover:shadow-2xl transition-all hover:-translate-y-2">
                                <div className="p-8 space-y-6">
                                    <div className="flex justify-between items-start">
                                        <div className="space-y-1">
                                            <div className="flex items-center gap-3">
                                                <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-gray-50 text-gray-400 border border-gray-100">#NODE-{req.id}</span>
                                                {req.userId === userId && <DeleteRequirementButton requirementId={req.id} />}
                                            </div>
                                            <h4 className="text-2xl font-black text-gray-900 tracking-tighter group-hover:text-emerald-700 transition-colors leading-tight">{req.title}</h4>
                                        </div>
                                        <div className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest ${getPriorityStyle(req.priority)}`}>
                                            {req.priority}
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="glass p-4 rounded-2xl space-y-1">
                                            <div className="text-[8px] font-black text-emerald-600 uppercase tracking-widest">Position</div>
                                            <div className="text-xs font-black text-gray-700 line-clamp-1">{req.location?.name || 'Manual Coordinate'}</div>
                                            <div className="text-[10px] text-gray-400 font-bold">{req.location?.building} • Rm {req.location?.roomNumber}</div>
                                        </div>
                                        <div className="glass p-4 rounded-2xl space-y-1">
                                            <div className="text-[8px] font-black text-emerald-600 uppercase tracking-widest">Reporting Personnel</div>
                                            <div className="text-xs font-black text-gray-700 line-clamp-1">{req.user?.name}</div>
                                            <div className="text-[10px] text-gray-400 font-bold">{new Date(req.createdAt!).toLocaleDateString()}</div>
                                        </div>
                                    </div>

                                    <div className="p-4 bg-gray-50/50 rounded-2xl border border-gray-100">
                                        <div className="text-[8px] font-black text-gray-400 uppercase tracking-widest mb-1 italic">Evidence Package</div>
                                        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                                            {req.images && req.images.length > 0 ? req.images.map((img: any) => (
                                                <a key={img.id} href={img.imageUrl} target="_blank" rel="noopener noreferrer" className="shrink-0">
                                                    <img className="h-20 w-20 rounded-xl object-cover border-4 border-white shadow-sm transition-transform hover:scale-105" src={img.imageUrl} alt="Node Evidence" />
                                                </a>
                                            )) : (
                                                <div className="h-20 w-entire flex items-center justify-center text-[10px] font-black text-gray-300 italic">PHOTO EVIDENCE REMOVED</div>
                                            )}
                                        </div>
                                    </div>

                                    <div className="pt-6 border-t border-gray-100">
                                        <div className="text-[8px] font-black text-emerald-600 uppercase tracking-[0.2em] mb-3">Status Synchronization</div>
                                        <UpdateStatusForm requirementId={req.id} currentStatus={req.status} />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
