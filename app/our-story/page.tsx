export default function OurStoryPage() {
    return (
        <div className="bg-white">
            <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center mb-8 sm:mb-16">
                    <div className="order-2 lg:order-1">
                        <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
                            We craft everyday wares to make urban life better, elegantly.
                        </h1>
                    </div>

                    <div className="order-1 lg:order-2">
                        <img
                            src="/our-story/our-story.webp"
                            alt="Urban life - person with backpack walking on rocks by the ocean"
                            className="w-full h-auto rounded-lg object-cover"
                        />
                    </div>
                </div>

                <div className="w-full mt-2">
                    <p className="text-base text-gray-700 leading-relaxed mb-6">
                        At the core of Kipa's ethos is a cool, design concept: seizing to the birth of the Kipa Wares System™, an innovative concept integrating this and is functionality. Today, Kipa Wares System™ offers over 120 interchangeable straps of all signature sizes, and more than 1,000 product combinations, all backed by a lifetime warranty.
                    </p>

                    <p className="text-base text-gray-700 leading-relaxed">
                        Kipa has expanded its presence to over four regions and countries across the globe, establishing retail stores in Melbourne, Taipei, Hong Kong and more. The brand has also teamed up with global artists and labels from various sectors, unlocking a world of limitless possibilities.
                    </p>
                </div>
            </div>
        </div>
    );
}
