import Image from "next/image";

export default function ServiceDetailSection({ service, reverse }) {
  return (
    <section className="py-20">
      <div
        className={`max-w-6xl mx-auto px-6 grid gap-10 items-center
        ${reverse ? "md:grid-cols-[1fr_1.2fr]" : "md:grid-cols-[1.2fr_1fr]"}
        md:grid-flow-col`}
      >
        {/* TEXT */}
        <div className={reverse ? "md:order-2" : ""}>
          <h2 className="text-3xl font-bold text-gray-900">
            {service.number}) {service.title}
          </h2>

          {service.subtitle && (
            <h3 className="text-xl font-semibold text-yellow-500 mt-2">
              {service.subtitle}
            </h3>
          )}

          <ul className="mt-6 space-y-3 text-gray-700">
            {service.points.map((point, index) => (
              <li key={index} className="flex gap-3">
                <span className="text-yellow-500 font-bold">›</span>
                {point}
              </li>
            ))}
          </ul>
        </div>

        {/* IMAGE */}
        <div className="relative w-full h-[300px] md:h-[420px] rounded-xl overflow-hidden">
          <h1>{service.number}</h1>
          <Image
            src={service.image}
            alt={service.title}
            fill
            className="object-contain"
          />
        </div>
      </div>
    </section>
  );
}
