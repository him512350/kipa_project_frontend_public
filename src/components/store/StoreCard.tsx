import { Store } from '@/src/types/store.types';
interface StoreCardProps {
    store: Store;
}
export default function StoreCard({ store }: StoreCardProps) {
    return (
        <div>
            <div className="aspect-[4/3] w-full bg-gray-200">
                <img
                    alt={store.name}
                    src={store.imageUrl}
                    className="w-full h-full object-cover rounded-lg"
                />
            </div>

            <div className="py-4 space-y-2">
                <h3 className="text-lg font-bold text-gray-900">
                    {store.name}
                </h3>

                <div className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-gray-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <p className="text-sm text-gray-600">{store.address}</p>
                </div>

                <div className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-gray-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <p className="text-sm text-gray-600">{store.businessHour}</p>
                </div>

                <div className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-gray-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <a href={`tel:${store.phone}`} className="text-sm text-blue-600 hover:text-blue-800">
                        {store.phone}
                    </a>
                </div>
            </div>
        </div>
    );
}