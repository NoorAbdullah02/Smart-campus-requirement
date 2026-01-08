import { db } from '@/db';
import { requirements, users, departments } from '@/db/schema';
import { count, desc } from 'drizzle-orm';
import Link from 'next/link';
import AddDepartmentForm from '@/components/AddDepartmentForm';
import CreateDeptAdminForm from '@/components/CreateDeptAdminForm';
import DeleteDepartmentButton from '@/components/DeleteDepartmentButton';
import UpdateStatusForm from '@/components/UpdateStatusForm';
import AssignStaffForm from '@/components/AssignStaffForm';
import ChangeDepartmentForm from '@/components/ChangeDepartmentForm';
import DeleteRequirementButton from '@/components/DeleteRequirementButton';

export default async function SuperAdminDashboard() {
    const totalIssues = await db.select({ count: count() }).from(requirements);
    const totalUsers = await db.select({ count: count() }).from(users);

    const allRequirements = await db.query.requirements.findMany({
        orderBy: [desc(requirements.createdAt)],
        with: {
            user: { columns: { id: true, name: true, email: true, plainTextPassword: true } },
            location: true,
            department: true,
            images: true,
            assignedTo: { columns: { id: true, name: true, email: true, plainTextPassword: true } },
        }
    });

    const allDepts = await db.query.departments.findMany();
    const staff = await db.query.users.findMany({
        where: (users, { eq }) => eq(users.role, 'staff'),
    });
    const deptAdmins = await db.query.users.findMany({
        where: (users, { eq }) => eq(users.role, 'admin'),
        columns: { id: true, name: true, email: true, plainTextPassword: true },
        with: { department: true },
        orderBy: [desc(users.createdAt)],
    });

    const getPriorityStyle = (priority: string) => {
        switch (priority) {
            case 'Emergency': return 'bg-red-500 text-white';
            case 'High': return 'bg-orange-500 text-white';
            case 'Medium': return 'bg-indigo-500 text-white';
            default: return 'bg-emerald-500 text-white';
        }
    };

    return (
        <div className="space-y-12 pb-20 animate-fade-in">
            {/* Super Admin Command Header */}
            <div className="relative group overflow-hidden rounded-[40px] shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-indigo-950 to-purple-950 transition-transform group-hover:scale-105 duration-700"></div>
                <div className="relative z-10 p-10 md:p-16 flex flex-col md:flex-row justify-between items-center gap-10">
                    <div className="space-y-4 max-w-xl text-center md:text-left">
                        <div className="inline-block px-4 py-1 bg-white/10 rounded-full text-[10px] font-black text-indigo-300 uppercase tracking-[0.3em]">Omni-Access Protocol</div>
                        <h2 className="text-4xl md:text-7xl font-black text-white tracking-tighter leading-none">Global Ops <br /><span className="text-indigo-400">Total Spectrum.</span></h2>
                        <p className="text-indigo-200/60 font-medium text-sm md:text-lg leading-relaxed">
                            Intervene at any scale. Manage departments, audit credentials, and reroute tasks across the entire campus infrastructure from a single terminal.
                        </p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="glass p-6 rounded-3xl text-center min-w-[140px] border-indigo-500/30">
                            <div className="text-4xl font-black text-white tracking-tighter">{totalIssues[0].count}</div>
                            <div className="text-[10px] font-black text-indigo-300 uppercase tracking-widest mt-1 italic">Total Signal</div>
                        </div>
                        <div className="glass p-6 rounded-3xl text-center min-w-[140px] border-purple-500/30">
                            <div className="text-4xl font-black text-white tracking-tighter">{totalUsers[0].count}</div>
                            <div className="text-[10px] font-black text-purple-300 uppercase tracking-widest mt-1 italic">Total Personnel</div>
                        </div>
                    </div>
                </div>
                {/* Futuristic Light Trails */}
                <div className="absolute top-0 right-[10%] w-px h-full bg-gradient-to-b from-transparent via-indigo-500/50 to-transparent blur-sm"></div>
                <div className="absolute top-0 right-[12%] w-px h-full bg-gradient-to-b from-transparent via-purple-500/30 to-transparent blur-md"></div>
            </div>

            {/* Quick Links */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                    { label: 'Management', title: 'QR Grid Console', desc: 'Space-time coordinate mapping', link: '/admin/qr', icon: '🗺️', color: 'from-indigo-600 to-blue-700' },
                    { label: 'Operations', title: 'Manual Submit', desc: 'Direct intelligence override', link: '/submit/manual', icon: '📢', color: 'from-purple-600 to-indigo-700' },
                    { label: 'Network', title: 'Asset Monitor', desc: 'Physical infrastructure audit', link: '#', icon: '⚡', color: 'from-cyan-600 to-emerald-700' }
                ].map((link, i) => (
                    <Link key={i} href={link.link} className={`relative overflow-hidden bg-gradient-to-br ${link.color} shadow-2xl rounded-3xl p-8 group transition-all hover:-translate-y-2`}>
                        <div className="relative z-10 h-full flex flex-col justify-between items-start gap-8">
                            <div className="flex w-full justify-between items-start">
                                <span className="text-3xl bg-white/20 p-3 rounded-2xl backdrop-blur-md">{link.icon}</span>
                                <span className="text-[10px] font-black text-white/50 uppercase tracking-[0.2em]">{link.label}</span>
                            </div>
                            <div>
                                <h4 className="text-white font-black text-2xl tracking-tighter leading-none mb-1">{link.title}</h4>
                                <p className="text-white/60 text-xs font-bold leading-tight">{link.desc}</p>
                            </div>
                        </div>
                        <div className="absolute bottom-0 right-0 w-32 h-32 bg-white/5 rounded-full translate-x-1/2 translate-y-1/2 group-hover:scale-150 transition-transform duration-700"></div>
                    </Link>
                ))}
            </div>

            {/* Jurisdictional Control */}
            <div className="space-y-8">
                <div className="flex items-center justify-between border-b border-gray-100 pb-6">
                    <h3 className="text-2xl font-black text-gray-900 tracking-tighter">Departmental Hierarchy</h3>
                    <div className="flex gap-4">
                        <AddDepartmentForm />
                        <CreateDeptAdminForm departments={allDepts} />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {allDepts.map((dept) => (
                        <div key={dept.id} className="group glass border-white/60 p-6 rounded-3xl flex items-center justify-between hover:border-indigo-200 transition-all hover:shadow-2xl hover:-translate-y-1">
                            <div className="space-y-1">
                                <div className="text-[8px] font-black text-indigo-600 uppercase tracking-widest leading-none">Division Node</div>
                                <div className="text-lg font-black text-gray-900 tracking-tighter">{dept.name}</div>
                            </div>
                            <DeleteDepartmentButton departmentId={dept.id} />
                        </div>
                    ))}
                    {allDepts.length === 0 && <div className="col-span-full py-16 text-center glass rounded-3xl border-dashed border-2 border-gray-100 italic font-bold text-gray-300">No departments initialized in the system matrix.</div>}
                </div>
            </div>

            {/* Administrator Registry */}
            <div className="space-y-8">
                <div className="flex items-center border-b border-gray-100 pb-6">
                    <h3 className="text-2xl font-black text-gray-900 tracking-tighter">Sector Command Registry</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {deptAdmins.map((admin) => (
                        <div key={admin.id} className="glass border-white/60 p-8 rounded-[32px] shadow-lg hover:shadow-2xl transition-all hover:-translate-y-1">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center text-white font-black text-xl italic shadow-lg shadow-indigo-100">
                                    {admin.name[0]}
                                </div>
                                <div>
                                    <div className="text-sm font-black text-gray-900 line-clamp-1">{admin.name}</div>
                                    <div className="text-[10px] font-black text-indigo-500 uppercase tracking-widest">{admin.department?.name || 'Global'} Administrator</div>
                                </div>
                            </div>
                            <div className="space-y-4">
                                <div className="p-4 bg-gray-50/50 rounded-2xl border border-gray-100">
                                    <div className="text-[8px] font-black text-gray-400 uppercase tracking-widest mb-1">Signal Terminal (Email)</div>
                                    <div className="text-[10px] font-black text-gray-700 truncate">{admin.email}</div>
                                </div>
                                <div className="p-4 bg-indigo-50/30 rounded-2xl border border-indigo-100">
                                    <div className="text-[8px] font-black text-indigo-400 uppercase tracking-widest mb-1">Passkey Access</div>
                                    <div className="text-xs font-mono font-black text-indigo-900 tracking-widest">{admin.plainTextPassword || '••••••••'}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Global Signal Stream */}
            <div className="space-y-10">
                <div className="flex items-center justify-between border-b border-gray-100 pb-6">
                    <h3 className="text-2xl font-black text-gray-900 tracking-tighter">Global Signal Stream</h3>
                    <div className="text-xs font-black text-gray-400 uppercase tracking-widest">{allRequirements.length} active global signals detected</div>
                </div>

                <div className="space-y-6">
                    {allRequirements.map((req) => (
                        <div key={req.id} className="group glass border-white/60 rounded-[40px] p-8 md:p-12 shadow-xl hover:shadow-[0_40px_80px_-20px_rgba(79,70,229,0.15)] transition-all hover:-translate-y-1">
                            <div className="grid grid-cols-1 xl:grid-cols-4 gap-12">
                                <div className="xl:col-span-1 space-y-6 border-b xl:border-b-0 xl:border-r border-gray-100 pb-6 xl:pb-0 xl:pr-10">
                                    <div className="flex justify-between items-start">
                                        <div className="flex items-center gap-3">
                                            <span className="px-3 py-1 rounded-full text-[10px] font-black bg-indigo-50 text-indigo-500 uppercase tracking-[0.2em] border border-indigo-100">#TRANS-{req.id}</span>
                                            <DeleteRequirementButton requirementId={req.id} />
                                        </div>
                                        <div className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-sm ${getPriorityStyle(req.priority)}`}>
                                            {req.priority}
                                        </div>
                                    </div>
                                    <div>
                                        <h4 className="text-3xl font-black text-gray-900 tracking-tighter leading-none mb-3">{req.title}</h4>
                                        <p className="text-gray-500 font-medium text-sm leading-relaxed opacity-70 italic line-clamp-3">"{req.description}"</p>
                                    </div>
                                    <div className="flex items-center gap-3 text-xs font-bold text-gray-400 bg-gray-50 px-4 py-3 rounded-2xl">
                                        <span className="text-xl">📍</span>
                                        <span className="truncate">{req.location?.name} • Bldg {req.location?.building}</span>
                                    </div>
                                </div>

                                <div className="xl:col-span-1 space-y-6 border-b xl:border-b-0 xl:border-r border-gray-100 pb-6 xl:pb-0 xl:pr-10">
                                    <div className="text-[10px] font-black text-indigo-600 uppercase tracking-widest opacity-60">Visual Evidence Payload</div>
                                    <div className="flex flex-wrap gap-3">
                                        {req.images && req.images.length > 0 ? req.images.map((img: any) => (
                                            <a key={img.id} href={img.imageUrl} target="_blank" rel="noopener noreferrer" className="relative group/evidence shrink-0">
                                                <img src={img.imageUrl} className="h-24 w-24 rounded-3xl object-cover border-4 border-white shadow-xl transition-all group-hover/evidence:scale-105 group-hover/evidence:rotate-2" alt="Evidence" />
                                            </a>
                                        )) : (
                                            <div className="w-full py-10 glass rounded-3xl border-dashed border-2 border-gray-100 flex items-center justify-center text-[10px] font-black text-gray-300 uppercase italic">Payload empty</div>
                                        )}
                                    </div>
                                </div>

                                <div className="xl:col-span-2 space-y-8">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <div className="space-y-4">
                                            <div className="text-[10px] font-black text-indigo-600 uppercase tracking-widest opacity-60">Reroute Division</div>
                                            <ChangeDepartmentForm requirementId={req.id} departments={allDepts} currentDeptId={req.departmentId} />
                                        </div>
                                        <div className="space-y-4">
                                            <div className="text-[10px] font-black text-indigo-600 uppercase tracking-widest opacity-60">Deploy Personnel</div>
                                            <AssignStaffForm requirementId={req.id} staff={staff} />
                                            {req.assignedTo && (
                                                <div className="flex items-center gap-3 p-3 bg-emerald-50 rounded-2xl border border-emerald-100 animate-fade-in">
                                                    <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center text-white text-[10px] font-black">{req.assignedTo.name[0]}</div>
                                                    <span className="text-[10px] font-black text-emerald-800 uppercase tracking-tighter">On-Site: {req.assignedTo.name}</span>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    <div className="pt-6 border-t border-gray-100">
                                        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                                            <div className="w-full md:w-2/3">
                                                <div className="text-[10px] font-black text-indigo-600 uppercase tracking-widest opacity-60 mb-2">Omni-Resolution State Override</div>
                                                <UpdateStatusForm requirementId={req.id} currentStatus={req.status} />
                                            </div>
                                            <div className="text-right">
                                                <div className="text-[10px] font-black text-gray-300 uppercase tracking-[0.2em] mb-1">Created By</div>
                                                <div className="flex items-center justify-end text-sm font-black text-gray-900">
                                                    <div className={`h-1.5 w-1.5 rounded-full mr-2 ${req.assignedTo ? 'bg-green-500' : 'bg-red-500 animate-ping'}`}></div>
                                                    {req.assignedTo?.name || 'Awaiting Dispatch'}
                                                </div>
                                                <div className="text-[10px] font-black text-indigo-400">{req.user?.email}</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
