// "use client";

// import { Swiper, SwiperSlide } from "swiper/react";
// import { Autoplay, Pagination } from "swiper/modules";
// import Image from "next/image";

// import "swiper/css";
// import "swiper/css/pagination";

// export default function StoreCarousel() {
//   const images = [
//     "/IMG_5143.JPG",
//     "/IMG_5144.JPG",
//     "/IMG_5160.JPG",
//     "/IMG_5162.JPG",
//     "/IMG_5164.JPG",
//     "/IMG_5167.JPG",
//     "/IMG_5169.JPG",
//   ];

//   return (
//     <section className="py-16 bg-gray-50">
//       <h2 className="text-3xl font-semibold text-center mb-8">
//         Our Store
//       </h2>

//       <div className="max-w-5xl mx-auto px-6">
//         <Swiper
//           modules={[Autoplay, Pagination]}
//           autoplay={{ delay: 3000 }}
//           loop
//           pagination={{ clickable: false }}
//           spaceBetween={20}
//           slidesPerView={1}
//           className="rounded-2xl overflow-hidden flex-auto"
//         >
//           {images.map((src, index) => (
//             <SwiperSlide key={index}>
//               <Image
//                 src={src}
//                 alt="Arihant Computers Store"
//                 width={1200}
//                 height={600}
//                 className="w-full h-[300px] md:h-[450px] object-cover"
//               />
//             </SwiperSlide>
//           ))}
//         </Swiper>
//       </div>
//     </section>
//   );
// }

"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { useRef } from "react";
import Image from "next/image";

import "swiper/css";
import "swiper/css/pagination";

export default function StoreCarousel() {

    const scrollRef = useRef<HTMLDivElement>(null);

    const scrollNext = () => {
        if (scrollRef.current) {
            scrollRef.current.scrollBy({
                left: 320 * 1, // scroll by 3 images
                behavior: "smooth",
            });
        }
    };

    const scrollPrevious = () => {
        if (scrollRef.current) {
            scrollRef.current.scrollBy({
                left: 320 * -1, // scroll by 3 images
                behavior: "smooth",
            });
        }
    };

    const images = [
        "/IMG_5143.JPG",
        "/IMG_5144.JPG",
        "/IMG_5160.JPG",
        "/IMG_5162.JPG",
        "/IMG_5164.JPG",
        "/IMG_5167.JPG",
        "/IMG_5169.JPG",
    ];

    return (
        <section className="py-16 bg-gray-50">

            {/* 📱 MOBILE SLIDER */}
            <div className="md:hidden px-6 space-x-6 md:space-x-0">
                <Swiper
                    modules={[Autoplay, Pagination]}
                    autoplay={{ delay: 3000 }}
                    loop
                    pagination={{ clickable: true }}
                    slidesPerView={1}
                    className="rounded-2xl overflow-hidden"
                >
                    {images.map((src, i) => (
                        <SwiperSlide key={i}>
                            <Image
                                src={src}
                                alt="Store Image"
                                width={1200}
                                height={600}
                                className="w-full h-[300px] object-cover"
                            />
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>

            {/* 🖥 DESKTOP QUEUE */}
            <div className="hidden md:block max-w-7xl mx-auto px-6">
                {/* IMAGE QUEUE */}
                <div
                    ref={scrollRef}
                    className="flex gap-6 overflow-hidden scroll-smooth rounded-xl object-cover"
                >
                    {images.map((src, i) => (
                        <Image
                            key={i}
                            src={src}
                            alt="Store Image"
                            width={300}
                            height={200}
                            className="min-w-70 h-110 object-cover rounded-xl shadow-sm hover:scale-105 transition"
                        />
                    ))}
                </div>

                {/* VIEW MORE BUTTON */}
                <div className="flex justify-between mt-6">
                    <button
                        onClick={scrollPrevious}
                        className="flex items-center gap-2 font-medium text-gray-700 hover:text-black"
                    >
                        <span className="text-xl">←</span>
                        View previous
                    </button>
                    <button
                        onClick={scrollNext}
                        className="flex items-center gap-2 font-medium text-gray-700 hover:text-black"
                    >
                        View more
                        <span className="text-xl">→</span>
                    </button>
                </div>
            </div>
        </section>
    );
}

