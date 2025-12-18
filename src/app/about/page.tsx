export default function AboutPage() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-5xl mx-auto text-center">
        {/* H1 Heading */}
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
          Arihant Computers
        </h1>

        {/* Divider */}
        <div className="w-20 h-1 bg-yellow-500 mx-auto my-6 rounded-full" />

        {/* Description */}
        <p className="text-gray-700 text-lg leading-relaxed mt-6">
          At <span className="font-semibold text-gray-900">Arihant Computers</span>, we believe technology should simplify life and empower growth. 
          With years of experience in delivering reliable IT solutions, we have become a trusted technology partner for homes, businesses, and institutions.
        </p>

        <p className="text-gray-700 text-lg leading-relaxed mt-6">
          From computer hardware and networking to security systems, power backup solutions, and smart automation, we provide end-to-end services tailored 
          to real-world needs. Our focus is not just on selling products, but on understanding challenges, recommending the right solutions, and offering 
          dependable after-sales support.
        </p>

        <p className="text-gray-700 text-lg leading-relaxed mt-6">
          What sets us apart is our commitment to quality, transparency, and long-term relationships. Every solution we deliver is backed by expert guidance, 
          genuine products, and responsive service — ensuring peace of mind for our customers.
        </p>

        <p className="text-gray-800 text-lg leading-relaxed mt-8 font-medium">
          Driven by innovation and guided by trust, Arihant Computers continues to move forward with one goal:
          <span className="block mt-2 font-semibold text-gray-900">
            delivering technology that works flawlessly today and adapts seamlessly for tomorrow.
          </span>
        </p>
      </div>
    </section>
  );
}
