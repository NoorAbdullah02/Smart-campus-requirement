import { db } from '@/db';
import { locations } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { notFound, redirect } from 'next/navigation';
import QRSubmitForm from '@/components/QRSubmitForm';
import { getSession } from '@/lib/auth';
import Link from 'next/link';

export default async function QRSubmitPage({ params }: { params: { qrCode: string } }) {
    const session = await getSession();
    if (!session?.user) {
        redirect('/login');
    }

    const { qrCode } = await (params as any);

    const departments = await db.query.departments.findMany();

    const location = await db.query.locations.findFirst({
        where: eq(locations.qrCode, qrCode),
    });

    if (!location) {
        notFound();
    }

    const ikConfig = {
        publicKey: process.env.NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY || process.env.IMAGEKIT_PUBLIC_KEY || '',
        urlEndpoint: process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT || process.env.IMAGEKIT_URL_ENDPOINT || '',
    };

    return (
        <div className="min-h-screen pt-32 pb-20 px-6">
            <div className="max-w-3xl mx-auto">
                <div className="mb-12 text-center space-y-4">
                    <div className="flex items-center justify-center gap-4 mb-8">
                        <div className="h-0.5 w-12 bg-gradient-to-r from-transparent to-indigo-600"></div>
                        <div className="w-12 h-12 bg-indigo-600 rounded-full flex items-center justify-center text-white shadow-xl shadow-indigo-200">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 17h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" /></svg>
                        </div>
                        <div className="h-0.5 w-12 bg-gradient-to-l from-transparent to-indigo-600"></div>
                    </div>
                    <h1 className="text-5xl font-black text-gray-900 tracking-tighter">QR Evidence Node</h1>
                    <p className="text-gray-500 font-bold text-sm uppercase tracking-[0.3em] opacity-80">Localized Observation Sync</p>
                </div>

                <div className="glass rounded-[48px] overflow-hidden shadow-2xl border-white/50">
                    <div className="bg-indigo-600 p-8 md:p-12 text-white relative">
                        <div className="relative z-10">
                            <h3 className="text-xs font-black uppercase tracking-[0.2em] opacity-70 mb-2">Authenticated Location</h3>
                            <div className="text-3xl md:text-4xl font-black tracking-tighter mb-4">{location.name}</div>
                            <div className="flex flex-wrap gap-4 text-sm font-bold opacity-90">
                                <span className="px-3 py-1 bg-white/20 rounded-lg backdrop-blur-md">🏢 {location.building}</span>
                                <span className="px-3 py-1 bg-white/20 rounded-lg backdrop-blur-md">🪜 Level {location.floor}</span>
                                <span className="px-3 py-1 bg-white/20 rounded-lg backdrop-blur-md">🚪 Room {location.roomNumber}</span>
                            </div>
                        </div>
                        {/* Decorative pattern */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
                    </div>

                    <div className="p-8 md:p-16">
                        <QRSubmitForm locationId={location.id} ikConfig={ikConfig} departments={departments} />
                    </div>
                </div>

                <div className="mt-12 text-center">
                    <Link href="/" className="text-gray-400 font-black text-xs uppercase tracking-widest hover:text-indigo-600 transition-colors">
                        ← Terminate Sync and Exit
                    </Link>
                </div>
            </div>
        </div>
    );
}
