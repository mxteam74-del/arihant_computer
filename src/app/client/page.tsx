export default function ClientsPage() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-14">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
            Our Clients
          </h1>
          <div className="w-20 h-1 bg-yellow-500 mx-auto my-6 rounded-full" />
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            We are proud to have earned the trust of businesses, institutions, and individuals
            through reliable solutions and consistent service.
          </p>
        </div>

        {/* Description */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <p className="text-gray-700 text-lg leading-relaxed">
            At <span className="font-semibold text-gray-900">Arihant Computers</span>, our clients
            come from diverse industries including retail, education, offices, manufacturing,
            and residential sectors. Each partnership reflects our commitment to quality,
            transparency, and long-term support.
          </p>

          <p className="text-gray-700 text-lg leading-relaxed mt-6">
            Whether it’s a single system setup or a complete infrastructure solution,
            we approach every project with the same level of dedication and professionalism.
          </p>
        </div>

        {/* Client Types / Industries */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {[
            "Retail Stores",
            "Corporate Offices",
            "Educational Institutions",
            "Manufacturing Units",
            "Healthcare Facilities",
            "Residential Clients",
            "Student",
            "Hospitals",
            
          ].map((client, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-2xl p-8 text-center shadow-sm hover:shadow-md transition"
            >
              <h3 className="text-xl font-semibold text-gray-900">
                {client}
              </h3>
            </div>
          ))}
        </div>

        {/* Trust Statement */}
        <div className="text-center mt-20">
          <p className="text-gray-800 text-lg font-medium">
            Trusted by our clients for dependable technology and responsive support.
          </p>
          <p className="mt-2 text-gray-700">
            We grow when our clients succeed.
          </p>
        </div>
      </div>
    </section>
  );
}
