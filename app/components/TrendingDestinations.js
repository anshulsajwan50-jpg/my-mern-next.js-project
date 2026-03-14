"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

const destinations = [
  {
    name: "Mussoorie",
    img: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Nainital",
    img: "https://images.unsplash.com/photo-1590766940554-634a7ed41450?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Rishikesh",
    img: "https://images.unsplash.com/photo-1586348943529-beaae6c28db9?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Jim Corbett",
    img: "https://corbettinfo.com/wp-content/uploads/2023/12/jim-corbett-conservation.png",
  },
  {
    name: "Almora",
    img: "https://images.unsplash.com/photo-1609947017136-9daf32a5eb16?q=80&w=1200&auto=format&fit=crop",
  },
];

export default function TrendingDestinations() {
  const router = useRouter();

  const handleClick = (place) => {
    const today = new Date();
    const checkIn = today.toISOString().split("T")[0];

    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const checkOut = tomorrow.toISOString().split("T")[0];

    router.push(
      `/search?destination=${place.name}&checkIn=${checkIn}&checkOut=${checkOut}&adults=2&children=0&rooms=1&childrenAges=[]`
    );
  };

  return (
    <section className="bg-white w-full px-6 py-20">

      {/* Heading */}
      <div className="mb-14 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
          Trending Destinations
        </h2>
        <div className="w-24 h-1 bg-blue-600 mx-auto mt-4 rounded-full"></div>
        <p className="text-gray-500 mt-4 max-w-xl mx-auto">
          Explore the most popular places in Uttarakhand
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {destinations.map((place, index) => (
          <div
            key={index}
            onClick={() => handleClick(place)}
            className="relative h-60 rounded-2xl overflow-hidden shadow-md group cursor-pointer"
          >
            <Image
              src={place.img}
              alt={place.name}
              fill
              sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 20vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />

            {/* Hover Overlay */}
            <div className="absolute inset-0 bg-blue-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            {/* Name */}
            <div className="absolute bottom-0 w-full bg-black/50 text-white text-center py-3 text-lg font-semibold">
              {place.name}
            </div>

            {/* Click hint */}
            <div className="absolute top-3 right-3 bg-white/90 text-blue-700 text-xs font-semibold px-2 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              View Properties →
            </div>

          </div>
        ))}
      </div>
    </section>
  );
}