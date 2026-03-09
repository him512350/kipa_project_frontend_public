import StoreCard from './StoreCard';
import {Store} from "@/src/types/store.types";

interface StoreGridProps {
    stores: Store[];
}

export default function StoreGrid({ stores }: StoreGridProps) {
    if (stores.length === 0) {
        return (
            <div className="text-center py-12">
                <p className="text-gray-500 text-lg">No stores found</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {stores.map((store) => (
                <StoreCard key={store.name} store={store} />
            ))}
        </div>
    );
}
