import Link from "next/link";
import HeroSection from "@/src/components/layout/HeroSection";
import ProductGrid from "@/src/components/product/ProductGrid";
import {getProductsByIds} from "@/src/services/products/getProductsByIds";

export default async function Home() {
  const featuredIds = [27, 28, 29, 30, 31, 32, 35, 37];
  const products = await getProductsByIds(featuredIds);

  return (
      <>
        <HeroSection/>

        {/*<div className="mt-2 relative px-6 py-32 sm:px-12 sm:py-40 lg:py-60 lg:px-16">*/}
        {/*  <div className="absolute inset-0 overflow-hidden">*/}
        {/*    <video*/}
        {/*        className="size-full object-cover"*/}
        {/*        autoPlay*/}
        {/*        muted*/}
        {/*        loop*/}
        {/*        playsInline*/}
        {/*    >*/}
        {/*      <source src="/home/video.mp4" type="video/mp4"/>*/}
        {/*    </video>*/}
        {/*  </div>*/}
        {/*  <div aria-hidden="true" className="absolute inset-0 bg-gray-900/30"/>*/}
        {/*  <div className="relative mx-auto flex max-w-3xl flex-col items-center text-center">*/}
        {/*    <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Founded By Rock-Climbing*/}
        {/*      Enthusiast</h2>*/}
        {/*    <p className="mt-3 text-xl text-white">*/}
        {/*      It all started with a climbing rope and a pulley.*/}
        {/*    </p>*/}
        {/*    <Link href="/products"*/}
        {/*          className="mt-8 block w-full rounded-md border border-transparent bg-white px-8 py-3 text-base font-medium text-gray-900 hover:bg-gray-100 sm:w-auto"*/}
        {/*    >*/}
        {/*      Explore*/}
        {/*    </Link>*/}
        {/*  </div>*/}
        {/*</div>*/}

        <div className="bg-gray-50">
          <div className="mx-auto max-w-2xl px-4 py-24 sm:px-6 sm:py-32 lg:max-w-7xl lg:px-8">
            <section aria-labelledby="details-heading">
              <div className="flex flex-col items-center text-center">
                <h2 id="details-heading"
                    className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                  Designed for the Urban Explorer
                </h2>
                <p className="mt-3 max-w-3xl text-lg text-gray-600">
                  Inspired by climbing gear, ropes, and tools, we creates pieces that reconnect the spirit
                  of outdoor adventure with city living
                </p>
              </div>
              <div className="mx-auto max-w-6xl">
                <div className="mt-16 grid grid-cols-1 gap-4 sm:gap-8 md:grid-cols-3 lg:gap-x-8">
                  <div>
                    <Link href="/collections/puffer-collection">
                      <img
                          alt="Drawstring top with elastic loop closure and textured interior padding."
                          src="/home/feature-3.webp"
                          className="w-full rounded-lg object-cover hover:opacity-90"
                      />
                    </Link>
                  </div>
                  <div>
                    <Link href="/collections/puffer-collection">
                      <img
                          alt="Front zipper pouch with included key ring."
                          src="/home/feature-4.webp"
                          className="w-full rounded-lg object-cover hover:opacity-90"
                      />
                    </Link>
                  </div>
                  <div>
                    <Link href="/collections/puffer-collection">
                      <img
                          alt="Drawstring top with elastic loop closure and textured interior padding."
                          src="/home/feature-5.webp"
                          className="w-full rounded-lg object-cover hover:opacity-90"
                      />
                    </Link>
                  </div>

                </div>
              </div>
            </section>
          </div>
        </div>

        <div className="bg-white">
          <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
            <div className="mb-6 md:mb-16 flex items-center justify-between">
              <h2 className="text-2xl font-bold tracking-tight text-gray-900">Top Picks</h2>
              <Link href="/products" className="text-sm font-medium text-black hover:text-gray-700">
                See everything
                <span aria-hidden="true"> &rarr;</span>
              </Link>
            </div>

            <ProductGrid products={products}/>
          </div>
        </div>

        <div className="relative bg-gray-800 px-6 py-32 sm:px-12 sm:py-40 lg:px-16">
          <div className="absolute inset-0 overflow-hidden">
            <img
                alt=""
                src="/home/our-story.webp"
                className="size-full object-cover"
            />
          </div>
          <div aria-hidden="true" className="absolute inset-0 bg-gray-900/50"/>
          <div className="relative mx-auto flex max-w-3xl flex-col items-center text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Started With A Climbing
              Rope And A Pulley</h2>
            <p className="mt-3 text-xl text-white">
              Unlocking a world of limitless possibilities.
            </p>
            <Link href="/our-story"
                  className="mt-8 block w-full rounded-md border border-transparent bg-white px-8 py-3 text-base font-medium text-gray-900 hover:bg-gray-100 sm:w-auto"
            >
              Read our story
            </Link>
          </div>
        </div>
      </>
  )
}