export default function MyAccountSkeleton() {
    return (
        <div className="bg-white">
            <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8 animate-pulse">
                <div className="mb-8 pb-8 border-b border-gray-200">
                    <div className="flex items-center justify-between mb-6">
                        <div className="h-10 bg-gray-200 rounded w-48"></div>
                        <div className="h-5 bg-gray-200 rounded w-20"></div>
                    </div>

                    <div className="flex gap-6 mt-4">
                        <div className="h-4 bg-gray-200 rounded w-24"></div>
                        <div className="h-4 bg-gray-200 rounded w-28"></div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-16">
                    <div className="lg:col-span-2">
                        <div className="h-7 bg-gray-200 rounded w-40 mb-6"></div>

                        <div className="hidden sm:grid sm:grid-cols-5 gap-4 pb-4 border-b border-gray-200">
                            <div className="h-4 bg-gray-200 rounded w-12"></div>
                            <div className="h-4 bg-gray-200 rounded w-12"></div>
                            <div className="h-4 bg-gray-200 rounded w-24"></div>
                            <div className="h-4 bg-gray-200 rounded w-28"></div>
                            <div className="h-4 bg-gray-200 rounded w-16"></div>
                        </div>

                        <div className="space-y-6">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="grid grid-cols-1 sm:grid-cols-5 gap-2 sm:gap-4 py-4 border-b border-gray-200">
                                    <div className="h-5 bg-gray-200 rounded w-16"></div>
                                    <div className="h-5 bg-gray-200 rounded w-32"></div>
                                    <div className="h-5 bg-gray-200 rounded w-20"></div>
                                    <div className="h-5 bg-gray-200 rounded w-24"></div>
                                    <div className="h-5 bg-gray-200 rounded w-20"></div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div>
                        <div className="h-7 bg-gray-200 rounded w-40 mb-6"></div>

                        <div className="h-5 bg-gray-200 rounded w-48"></div>
                    </div>
                </div>
            </div>
        </div>
    );
}
