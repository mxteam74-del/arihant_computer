import Image from "next/image";

export default function ServiceCard({ title, description, image }) {
  return (
    <div className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden">
      {/* Image */}
      <div className="relative h-48 w-full">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <h3 className="text-white text-xl font-semibold text-center px-4">
            {title}
          </h3>
        </div>
      </div>
      <div>
        <p className="text-gray-700 text-center px-4 font-sans text-[15px] p-4">
          {description}
        </p>
      </div>

    </div >
  );
}
