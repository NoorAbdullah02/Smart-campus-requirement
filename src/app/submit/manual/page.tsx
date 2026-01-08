import { db } from '@/db';
import ManualSubmitForm from '@/components/ManualSubmitForm';
import Link from 'next/link';

export default async function ManualSubmitPage() {
    const departments = await db.query.departments.findMany();
    const ikConfig = {
        publicKey: process.env.NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY || process.env.IMAGEKIT_PUBLIC_KEY || '',
        urlEndpoint: process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT || process.env.IMAGEKIT_URL_ENDPOINT || '',
    };

    return (
        <div className="min-h-screen pt-32 pb-20 px-6">
            <div className="max-w-3xl mx-auto">
                <div className="mb-12 text-center space-y-4">
                    <Link href="/" className="inline-block group transition-transform hover:scale-105 active:scale-95">
                        <div className="w-16 h-16 bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl shadow-xl flex items-center justify-center text-white font-black text-2xl mx-auto mb-6 italic transform -rotate-3 group-hover:rotate-0 transition-transform">S</div>
                    </Link>
                    <h1 className="text-5xl font-black text-gray-900 tracking-tighter">Submit Intelligence</h1>
                    <p className="text-gray-500 font-bold text-sm uppercase tracking-[0.3em] opacity-80">Manual Issue Transmission Node</p>
                </div>

                <div className="glass rounded-[48px] p-8 md:p-16 shadow-2xl border-white/50">
                    <ManualSubmitForm departments={departments} ikConfig={ikConfig} />
                </div>

                <div className="mt-12 text-center">
                    <Link href="/" className="text-gray-400 font-black text-xs uppercase tracking-widest hover:text-indigo-600 transition-colors">
                        ← Terminate and Return
                    </Link>
                </div>
            </div>
        </div>
    );
}
