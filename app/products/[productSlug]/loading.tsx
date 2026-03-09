export default function Loading() {
    return (
        <div className="bg-white">
            <div className="mx-auto max-w-7xl pb-16 md:py-16 md:px-8 animate-pulse">
                <div className="grid grid-cols-1 md:grid-cols-2 md:items-start md:gap-x-8">

                    <div className="flex flex-col-reverse">
                        <div className="aspect-6/7 sm:aspect-4/5 w-full bg-gray-200 md:rounded-lg"/>
                    </div>

                    <div className="mt-10 px-8 sm:mt-16 md:px-0 md:mt-0">
                        <div className="h-10 bg-gray-200 rounded-md w-3/4"/>

                        <div className="mt-6 h-8 bg-gray-200 rounded-md w-1/4"/>

                        <div className="mt-10 space-y-3">
                            <div className="h-4 bg-gray-200 rounded w-full"/>
                            <div className="h-4 bg-gray-200 rounded w-full"/>
                            <div className="h-4 bg-gray-200 rounded w-2/3"/>
                        </div>

                        <div className="mt-10">
                            <div className="h-12 bg-gray-200 rounded-md w-full max-w-xs"/>
                        </div>

                        <div className="mt-8 border-t border-gray-200 pt-8 space-y-4">
                            <div className="h-4 bg-gray-200 rounded w-1/2"/>
                            <div className="h-3 bg-gray-100 rounded w-1/3"/>
                            <div className="h-3 bg-gray-100 rounded w-1/3"/>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}