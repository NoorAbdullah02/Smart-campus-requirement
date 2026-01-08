import { db } from '@/db';
import { requirements, users } from '@/db/schema';
import { desc, and, eq } from 'drizzle-orm';
import Link from 'next/link';
import { getSession } from '@/lib/auth';
import AssignStaffForm from '../AssignStaffForm';
import UpdateStatusForm from '../UpdateStatusForm';
import DeleteRequirementButton from '../DeleteRequirementButton';

export default async function AdminDashboard() {
    const session = await getSession();
    const departmentId = session?.user?.departmentId;

    const deptRequirements = await db.query.requirements.findMany({
        where: departmentId ? eq(requirements.departmentId, departmentId) : undefined,
        orderBy: [desc(requirements.createdAt)],
        with: {
            user: true,
            location: true,
            assignedTo: true,
            images: true,
            department: true,
        }
    });
    const staff = await db.query.users.findMany({
        where: and(
            eq(users.role, 'staff'),
            eq(users.departmentId, departmentId)
        ),
    });

    if (!departmentId) {
        return (
            <div className="p-10 text-center glass rounded-3xl">
                <h2 className="text-xl font-black text-red-500">Security Alert</h2>
                <p className="text-gray-500 font-bold">Your administrative account is not linked to any department. Contact SuperAdmin.</p>
            </div>
        );
    }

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
            {/* Admin Header */}
            <div className="relative group overflow-hidden rounded-[40px] shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-indigo-700 to-indigo-900 transition-transform group-hover:scale-105 duration-700"></div>
                <div className="relative z-10 p-10 md:p-16 flex flex-col md:flex-row justify-between items-center gap-10">
                    <div className="space-y-4 max-w-xl text-center md:text-left">
                        <div className="inline-block px-4 py-1 bg-white/10 rounded-full text-[10px] font-black text-white uppercase tracking-[0.2em]">Authority Level: Sector Lead</div>
                        <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter leading-none">Command Center <br /><span className="opacity-50">Sector Pulse.</span></h2>
                        <p className="text-indigo-100/80 font-bold text-sm md:text-base leading-relaxed">
                            Monitor, dispatch, and resolve. You are supervising the digital twin of your department's physical infrastructure.
                        </p>
                    </div>
                    <div>
                        <Link href="/admin/qr" className="group/btn relative px-8 py-4 bg-white rounded-2xl text-indigo-900 font-black text-sm shadow-2xl hover:bg-indigo-50 transition-all hover:-translate-y-1 active:scale-95 flex items-center gap-3 uppercase tracking-widest">
                            <span>Manage QR Grid</span>
                            <span className="transition-transform group-hover/btn:rotate-45">↗</span>
                        </Link>
                    </div>
                </div>
                <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-indigo-400/20 rounded-full blur-3xl"></div>
            </div>

            {/* Tactical Grid */}
            <div className="space-y-10">
                <div className="flex items-center justify-between border-b border-gray-100 pb-6">
                    <h3 className="text-2xl font-black text-gray-900 tracking-tighter text-indigo-900">Jurisdictional Stream</h3>
                    <div className="text-xs font-black text-gray-400 uppercase tracking-widest">{deptRequirements.length} active nodes in sector</div>
                </div>

                {deptRequirements.length === 0 ? (
                    <div className="glass rounded-[40px] py-32 text-center border-dashed border-2 border-gray-100">
                        <div className="text-6xl mb-6 grayscale opacity-20">🛡️</div>
                        <h4 className="text-2xl font-black text-gray-900 tracking-tighter mb-2">Sector Secure</h4>
                        <p className="text-gray-400 font-bold">No anomalies detected in your department's jurisdiction.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {deptRequirements.map((req) => (
                            <div key={req.id} className="group glass border-white/60 rounded-[32px] overflow-hidden shadow-md hover:shadow-2xl transition-all hover:-translate-y-2">
                                <div className="p-8 space-y-6">
                                    <div className="flex justify-between items-start">
                                        <div className="space-y-1">
                                            <div className="flex items-center gap-3">
                                                <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-gray-50 text-gray-400 border border-gray-100">#NODE-{req.id}</span>
                                                <DeleteRequirementButton requirementId={req.id} />
                                            </div>
                                            <h4 className="text-2xl font-black text-gray-900 tracking-tighter group-hover:text-indigo-800 transition-colors leading-tight">{req.title}</h4>
                                        </div>
                                        <div className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest ${getPriorityStyle(req.priority)}`}>
                                            {req.priority}
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="glass p-4 rounded-2xl space-y-1 border border-indigo-50">
                                            <div className="text-[8px] font-black text-indigo-600 uppercase tracking-widest">Coordinates</div>
                                            <div className="text-xs font-black text-gray-700 line-clamp-1">{req.location?.name || 'Manual Signal'}</div>
                                            <div className="text-[10px] text-gray-400 font-bold">{req.location?.building} • Lv {req.location?.floor}</div>
                                        </div>
                                        <div className="glass p-4 rounded-2xl space-y-1 border border-indigo-50">
                                            <div className="text-[8px] font-black text-indigo-600 uppercase tracking-widest">Reporting Personnel</div>
                                            <div className="text-xs font-black text-gray-700 line-clamp-1">{req.user?.name}</div>
                                            <div className="text-[10px] text-gray-400 font-bold">{new Date(req.createdAt!).toLocaleDateString()}</div>
                                        </div>
                                    </div>

                                    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                                        {req.images && req.images.length > 0 ? req.images.map((img: any) => (
                                            <a key={img.id} href={img.imageUrl} target="_blank" rel="noopener noreferrer" className="shrink-0 group/img relative">
                                                <img className="h-24 w-24 rounded-2xl object-cover border-4 border-white shadow-xl transition-transform group-hover/img:scale-105" src={img.imageUrl} alt="Sector Evidence" />
                                                <div className="absolute inset-0 bg-indigo-600/10 opacity-0 group-hover/img:opacity-100 rounded-2xl transition-opacity"></div>
                                            </a>
                                        )) : (
                                            <div className="w-full py-8 glass rounded-2xl flex items-center justify-center text-[10px] font-black text-gray-300 uppercase tracking-widest bg-gray-50/50">No photographic evidence transmitted</div>
                                        )}
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-gray-100">
                                        <div className="space-y-3">
                                            <div className="text-[8px] font-black text-indigo-600 uppercase tracking-[0.2em]">Assignment Logic</div>
                                            <div className="scale-95 origin-left">
                                                <AssignStaffForm requirementId={req.id} staff={staff} />
                                            </div>
                                            {req.assignedTo && (
                                                <div className="flex items-center gap-2 px-3 py-2 bg-indigo-50/50 rounded-xl border border-indigo-100 animate-fade-in">
                                                    <div className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse"></div>
                                                    <span className="text-[10px] font-black text-indigo-900 uppercase tracking-tighter">Assigned: {req.assignedTo.name}</span>
                                                </div>
                                            )}
                                        </div>
                                        <div className="space-y-3">
                                            <div className="text-[8px] font-black text-indigo-600 uppercase tracking-[0.2em]">Status Matrix</div>
                                            <div className="scale-95 origin-left">
                                                <UpdateStatusForm requirementId={req.id} currentStatus={req.status} />
                                            </div>
                                        </div>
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
