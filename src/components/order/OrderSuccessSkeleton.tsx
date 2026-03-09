export default function OrderSuccessSkeleton() {
    return (
        <div className="bg-white">
            <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
                <div className="max-w-3xl mx-auto animate-pulse">
                    <div className="text-center mb-8">
                        <div className="w-20 h-20 bg-gray-200 rounded-full mx-auto mb-4"></div>
                        <div className="h-10 bg-gray-200 rounded w-80 mx-auto mb-2"></div>
                        <div className="h-6 bg-gray-200 rounded w-96 mx-auto"></div>
                    </div>

                    <div className="bg-gray-50 rounded-lg shadow-sm p-8 mb-6">
                        <div className="h-8 bg-gray-200 rounded w-48 mb-6"></div>

                        <div className="grid grid-cols-2 gap-4 mb-6 pb-6 border-b border-gray-200">
                            <div className="space-y-2">
                                <div className="h-4 bg-gray-200 rounded w-20"></div>
                                <div className="h-6 bg-gray-200 rounded w-16"></div>
                            </div>
                            <div className="space-y-2">
                                <div className="h-4 bg-gray-200 rounded w-16"></div>
                                <div className="h-6 bg-gray-200 rounded w-24"></div>
                            </div>
                            <div className="space-y-2">
                                <div className="h-4 bg-gray-200 rounded w-16"></div>
                                <div className="h-6 bg-gray-200 rounded w-20"></div>
                            </div>
                            <div className="space-y-2">
                                <div className="h-4 bg-gray-200 rounded w-16"></div>
                                <div className="h-6 bg-gray-200 rounded w-24"></div>
                            </div>
                        </div>

                        <div className="h-6 bg-gray-200 rounded w-32 mb-4"></div>
                        <div className="space-y-3">
                            <div className="flex justify-between items-center py-2">
                                <div className="flex-1">
                                    <div className="h-5 bg-gray-200 rounded w-48 mb-2"></div>
                                    <div className="h-4 bg-gray-200 rounded w-24"></div>
                                </div>
                                <div className="h-5 bg-gray-200 rounded w-20"></div>
                            </div>
                            <div className="flex justify-between items-center py-2">
                                <div className="flex-1">
                                    <div className="h-5 bg-gray-200 rounded w-40 mb-2"></div>
                                    <div className="h-4 bg-gray-200 rounded w-24"></div>
                                </div>
                                <div className="h-5 bg-gray-200 rounded w-20"></div>
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-4">
                        <div className="flex-1 h-12 bg-gray-200 rounded-md"></div>
                        <div className="flex-1 h-12 bg-gray-200 rounded-md"></div>
                    </div>
                </div>
            </div>
        </div>
    );
}
