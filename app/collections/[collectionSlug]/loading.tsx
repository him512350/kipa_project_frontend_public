export default function Loading() {
    return (
        <div className="bg-white">
            <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8 animate-pulse">
                <div className="mb-6 md:mb-16">
                    <div className="h-10 bg-gray-200 rounded w-1/3 mb-2"/>
                    <div className="h-6 bg-gray-200 rounded w-1/2"/>
                </div>

                <div
                    className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                        <div key={i} className="space-y-4">
                            <div className="aspect-square bg-gray-200 rounded-lg"/>
                            <div className="h-4 bg-gray-200 rounded w-3/4"/>
                            <div className="h-4 bg-gray-200 rounded w-1/2"/>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}