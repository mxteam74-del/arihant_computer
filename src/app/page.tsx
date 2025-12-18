"use client";

import Link from "next/link";
import Image from "next/image";
import StoreCarousel from "./component/storecaousel";
import ServiceCards from "./component/serviceCards";
import { services } from "./lib/sevices";


export default function Home() {
  return (
    <main className="min-h-dvh font-sans bg-white text-black">
      {/* HERO SECTION */}
      <section className="text-center relative h-[25vh] md:h-[40vh] w-full">
        <Image
          src="/IMG_E5138.JPG"
          alt="Background"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/70"></div>
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white px-4">
          <h1 className="text-2xl md:text-5xl font-bold">
            Arihant Computers
          </h1>
          <p className="mt-3 text-sm md:text-xl">
            Possibilities and Beyond...
          </p>
          <p className="mt-4 max-w-2xl text-[10px] md:text-base">
            Innovative technology solutions with reliable support for
            businesses, institutions, and homes.
          </p>
        </div>
      </section>

      {/* SERVICES OVERVIEW */}
      <section className="py-3 px-6 max-w-7xl mx-auto">
        <h2 className="text-3xl font-semibold text-center my-12">Our Core Services</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
          {services.slice(0, 3).map((service, index) => (
            <ServiceCards key={service.index}
              title={service.title}
              description={service.description}
              image={service.image} />
          ))}
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 py-6">
          {[
            "Computer Hardware & Repair",
            "IT Solutions & Consultancy",
            "Networking Solutions",
            "Security & Surveillance Systems",
            "Power Backup Solutions",
            "Automation & Smart Systems",
          ].map((service) => (
            <Link key={service} href="/service" className="border rounded-2xl p-6 shadow-sm hover:shadow-xl transition">
              <div key={service}>
                <h3 className="text-lg font-semibold mb-2">{service}</h3>
                <p className="text-sm text-gray-500">
                  Reliable, scalable and future-ready solutions tailored to your needs.
                </p>
              </div>
            </Link>
          ))}
        </div>
        <div className="text-center mb-15 mt-5">
          <Link
            href="/service"
            className="text-blue px-8 py-3 rounded-lg hover:bg-blue-700 hover:text-white transition">
            View All Services
          </Link>
        </div>
      </section>

      <StoreCarousel />

      {/* ABOUT US */}
      <section className="bg-gray-50 py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-semibold mb-6 text-center">About Arihant Computers</h2>
          <p className="text-gray-600 leading-relaxed">
            With over 20 years of experience, Arihant Computers is a trusted name in computer hardware,
            IT infrastructure, networking, and security solutions. Having served more than 100,000 customers
            with a dedicated team of 40 professionals, we focus on delivering dependable technology and
            exceptional after-sales support.
          </p>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="py-16 px-6 max-w-7xl mx-auto">
        <h2 className="text-3xl font-semibold text-center mb-10">Industries We Serve</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-gray-700">
          {[
            "Industries",
            "Hospitals",
            "Educational Institutes",
            "Hotels",
            "Real Estate",
            "Corporate Offices",
            "Retail Businesses",
            "Government Projects",
          ].map((industry) => (
            <div key={industry} className="border rounded-xl py-4 px-2">
              {industry}
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-gray-100 py-16 px-6">
        <h2 className="text-3xl font-semibold text-center mb-10">What Our Clients Say</h2>
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6">
          {["Outstanding service and reliable solutions.", "Professional team with excellent support.", "Our go-to partner for IT and hardware needs."].map((quote, index) => (
            <div key={index} className="bg-white p-6 rounded-2xl shadow-sm">
              <p className="text-gray-600">“{quote}”</p>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="py-16 px-6 max-w-5xl mx-auto">
        <h2 className="text-3xl font-semibold mb-6 text-center">Contact Us</h2>
        <div className="text-center text-gray-600 space-y-2">
          <p>In Front of Bank of Baroda, Ramadhin Marg, Rajnandgaon (C.G.)</p>
          <p>Sales: 7788997611 | Service: 7788997644</p>
          <p>Email: info@arihantcomputer.in</p>
          <p>Website: www.arihantcomputer.in</p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-gray-400 py-6 text-center text-sm">
        © {new Date().getFullYear()} Arihant Computers. All rights reserved.
      </footer>
    </main>
  );
}

// import Image from "next/image";

// export default function Home() {
//   return (
//     <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
//       <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
//         <Image
//           className="dark:invert"
//           src="/next.svg"
//           alt="Next.js logo"
//           width={100}
//           height={20}
//           priority
//         />
//         <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
//           <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
//             To get started, edit the page.tsx file.
//           </h1>
//           <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
//             Looking for a starting point or more instructions? Head over to{" "}
//             <a
//               href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//               className="font-medium text-zinc-950 dark:text-zinc-50"
//             >
//               Templates
//             </a>{" "}
//             or the{" "}
//             <a
//               href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//               className="font-medium text-zinc-950 dark:text-zinc-50"
//             >
//               Learning
//             </a>{" "}
//             center.
//           </p>
//         </div>
//         <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
//           <a
//             className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
//             href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             <Image
//               className="dark:invert"
//               src="/vercel.svg"
//               alt="Vercel logomark"
//               width={16}
//               height={16}
//             />
//             Deploy Now
//           </a>
//           <a
//             className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
//             href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             Documentation is here man
//           </a>
//         </div>
//       </main>
//     </div>
//   );
// }

