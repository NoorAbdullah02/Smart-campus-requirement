import { db } from '@/db';
import { locations } from '@/db/schema';
import { getSession } from '@/lib/auth';
import QRCodeCanvas from '@/components/QRCodeCanvas';
import { desc } from 'drizzle-orm';
import CreateLocationForm from '@/components/CreateLocationForm';

export default async function AdminQRPage() {
    const session = await getSession();
    // Authorization check (commented for now or strict)
    // if (!session?.user || session.user.role !== 'admin') { ... }

    const allLocations = await db.select().from(locations).orderBy(desc(locations.createdAt));

    return (
        <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Location & QR Management</h1>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                {/* Create Location Form Component */}
                <CreateLocationForm />

                {/* List Locations */}
                <div className="bg-white shadow overflow-hidden sm:rounded-lg">
                    <div className="px-4 py-5 sm:px-6">
                        <h3 className="text-lg leading-6 font-medium text-gray-900">Existing Locations</h3>
                    </div>
                    <ul role="list" className="divide-y divide-gray-200">
                        {allLocations.map((loc) => (
                            <li key={loc.id} className="p-4 hover:bg-gray-50 flex justify-between items-center">
                                <div>
                                    <p className="text-sm font-medium text-indigo-600 truncate">{loc.name}</p>
                                    <p className="text-sm text-gray-500">{loc.building} - Rm {loc.roomNumber}</p>
                                </div>
                                <div className="flex flex-col items-center">
                                    {loc.qrCode && <QRCodeCanvas text={`http://localhost:3000/submit/${loc.qrCode}`} />}
                                    <span className="text-xs text-gray-400 mt-1">Scan to Report</span>
                                </div>
                            </li>
                        ))}
                        {allLocations.length === 0 && (
                            <li className="p-4 text-center text-gray-500">No locations found.</li>
                        )}
                    </ul>
                </div>
            </div>
        </div>
    );
}
