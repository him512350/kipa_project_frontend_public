import StoreGrid from "@/src/components/store/StoreGrid";
import {storeInfo} from "@/src/components/store/storeInfo";

export default function StoresPage() {
    return (
        <div className="bg-white">
            <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
                <div className="mb-6 md:mb-16">
                    <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-2">
                        Store Information
                    </h1>
                    <p className="text-lg text-gray-600">Find our store locations and visit us</p>
                </div>
                <StoreGrid stores={storeInfo.store} />
            </div>
        </div>
    );
}