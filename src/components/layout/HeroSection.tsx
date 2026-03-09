"use client";

import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import Link from "next/link";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const slides = [
    {
        id: 1,
        title: "New Season Collection",
        desktopImage: "/home/tp-slide2.webp",
        mobileImage: "/home/tp-slide2-mobile.webp",
        link: "/collections/puffer-collection",
    },
    {
        id: 2,
        title: "Premium Quality Products",
        desktopImage: "/home/tp-slide3.jpg",
        mobileImage: "/home/tp-slide3-mobile.webp",
        link: "/collections/crossbody-straps",
    },
    {
        id: 3,
        title: "Discover Your Perfect Style",
        desktopImage: "/home/tp-slide1.webp",
        mobileImage: "/home/tp-slide1-mobile.webp",
        link: "/collections/reflective-collection",
    },
];

export default function HeroSection() {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative w-full h-auto"
        >
            <Swiper
                modules={[Navigation, Autoplay]}
                navigation
                autoplay={{
                    delay: 5000,
                    disableOnInteraction: false,
                }}
                loop={true}
                slidesPerView={1}
                breakpoints={{
                    1024: {
                        slidesPerView: 1.5,
                        spaceBetween: 12,
                    },
                }}
                className="hero-swiper"
            >
                {slides.map((slide) => (
                    <SwiperSlide key={slide.id}>
                        <Link href={slide.link} className="block relative w-full">
                            {/* Desktop Image */}
                            <img
                                alt={slide.title}
                                src={slide.desktopImage}
                                className="w-full h-auto object-cover hidden md:block"
                            />
                            {/* Mobile Image */}
                            <img
                                alt={slide.title}
                                src={slide.mobileImage}
                                className="w-full h-auto object-cover block md:hidden"
                            />
                            {/* Dark Overlay - pointer-events-none allows clicks to pass through */}
                            <div aria-hidden="true" className="absolute inset-0 bg-gray-900/15 pointer-events-none" />
                        </Link>
                    </SwiperSlide>
                ))}
            </Swiper>

            <style jsx global>{`
                .hero-swiper .swiper-button-next,
                .hero-swiper .swiper-button-prev {
                    color: white;
                    width: 1.5em;
                    height: 1.5em;
                }

            `}</style>
        </motion.div>
    );
}

