"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Navbar() {
  const [open, setOpen] = useState(false);

   useEffect(() => {
    if (open) {
      // Disable scroll
      document.body.classList.add('overflow-hidden');
    } else {
      // Re-enable scroll
      document.body.classList.remove('overflow-hidden');
    }

    // Cleanup: Ensure scroll is re-enabled if component unmounts
    return () => document.body.classList.remove('overflow-hidden');
  }, [open]);

  return (
    <>
      {/* NAVBAR */}
      <header className="top-0 z-50 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-1 flex items-center justify-between font-sans">

          {/* LEFT: HAMBURGER + LOGO */}
          <div className="ml-auto items-right gap-4 right">
              <button
                onClick={() => setOpen(true)}
                className="md:hidden text-2xl text-black"
              >
                ☰
              </button>
          </div>

          {/* DESKTOP MENU  */}
          <nav className="hidden md:flex gap-6 text-black">
            <Link href="/">Home</Link>
            <Link href="/service">Services</Link>
            <Link href="/about">About</Link>
            <Link href="/client">Clients</Link>
            <Link href="/contact">Contact</Link>
          </nav>
        </div>
      </header>

      {/* OVERLAY */}
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-40 bg-black/40 transition-opacity
        ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
      />

      {/* LEFT SIDEBAR */}
      <aside
        className={`fixed top-0 right-0 z-50 h-full w-64 bg-white shadow-xl
        transform transition-transform duration-300 ease-in-out
        ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="p-6">
          <button
            onClick={() => setOpen(false)}
            className="text-xl mb-6 text-black"
          >
            ✕
          </button>

          <nav className="flex flex-col gap-4 text-gray-700">
            <Link href="/" onClick={() => setOpen(false)}>Home</Link>
            <Link href="/service" onClick={() => setOpen(false)}>Services</Link>
            <Link href="/about" onClick={() => setOpen(false)}>About</Link>
            <Link href="/client" onClick={() => setOpen(false)}>Clients</Link>
            <Link href="/contact" onClick={() => setOpen(false)}>Contact</Link>
          </nav>
        </div>
      </aside>
    </>
  );
}


// import { useState } from "react";
// import Link from "next/link";

// export default function Navbar() {
//   const [open, setOpen] = useState(false);

//   return (
//     <>
//       <header className="sticky top-0 z-50 bg-white shadow-sm">
//         <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">


//           {/* DESKTOP MENU */}
//           <nav className="hidden md:flex gap-6 text-black">
//             <Link href="/">Home</Link>
//             <Link href="/services">Services</Link>
//             <Link href="/about">About</Link>
//             <Link href="/clients">Clients</Link>
//             <Link href="/contact">Contact</Link>
//           </nav>

//           {/* MOBILE BUTTON */}
//           <button
//             onClick={() => setOpen(true)}
//             className="md:hidden text-2xl text-black"
//           >
//             ☰
//           </button>
//         </div>
//       </header>

//       {/* MOBILE SIDEBAR */}
//       {open && (
//         <div className="fixed inset-0 z-40 bg-black/40" onClick={() => setOpen(false)} />
//       )}

//       <div
//         className={`fixed top-0 right-0 left-0 z-50 h-full w-64 bg-white transform transition-transform duration-300
//         ${open ? "translate-x-0" : "translate-x-full"}`}
//       >
//         <div className="p-6 text-black">
//           <button
//             onClick={() => setOpen(false)}
//             className="text-xl mb-6"
//           >
//             ✕
//           </button>

//           <nav className="space-y-4">
//             <Link href="/" onClick={() => setOpen(false)}>Home</Link>
//             <Link href="/services" onClick={() => setOpen(false)}>Services</Link>
//             <Link href="/about" onClick={() => setOpen(false)}>About</Link>
//             <Link href="/clients" onClick={() => setOpen(false)}>Clients</Link>
//             <Link href="/contact" onClick={() => setOpen(false)}>Contact</Link>
//           </nav>
//         </div>
//       </div>
//     </>
//   );
// }
