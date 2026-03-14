"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const destinationsData = {
  cultural: [
    { name: "Chamoli", img: "https://www.euttarakhand.com/wp-content/uploads/2016/04/Ramman-Festival.jpg", lat: 30.4, lon: 79.3 },
    { name: "Pauri", img: "https://www.traveltourguru.in/wp-content/uploads/2016/10/Kumouni-Dress.jpg", lat: 30.15, lon: 78.78 },
    { name: "Haridwar", img: "https://www.hoteldekho.com/storage/img/tourattraction/1651217314capture-1626853005.jpg", lat: 29.95, lon: 78.16 },
    { name: "Rishikesh", img: "https://tse3.mm.bing.net/th/id/OIP.AWzvDF9ZTim0R7j57B0YjQHaFS?pid=Api&P=0&h=180", lat: 30.09, lon: 78.29 },
  ],
  adventure: [
    { name: "Valley of Flowers", img: "https://images.prismic.io/indiahike/226b9030-85aa-4032-a0a0-1562d697ff53_ValleyOfFlowers+-+Pavan+Jain+-+Blooming+flowers+of+the+valley.jpg?auto=compress,format", lat: 30.73, lon: 79.6 },
    { name: "Kedarnath Trek", img: "https://www.namasteindiatrip.com/blog/wp-content/uploads/2019/04/Trek-to-Kedarnath-Dham.jpg", lat: 30.73, lon: 79.07 },
    { name: "Chopta Trek", img: "https://uktreks.com/wp-content/uploads/2022/09/chopta-banner1.jpg", lat: 30.49, lon: 79.22 },
    { name: "Roopkund Trek", img: "https://www.nomadadventures.co.in/wp-content/uploads/2022/05/Roopkund-7.jpg", lat: 30.25, lon: 79.73 },
  ],
  photography: [
    { name: "Auli", img: "https://images.lifestyleasia.com/wp-content/uploads/sites/7/2022/10/31194513/auli.jpeg", lat: 30.53, lon: 79.57 },
    { name: "Mussoorie", img: "https://3.bp.blogspot.com/-qcyB1dkZv1c/WE0OQOvNkpI/AAAAAAAAUi0/W4Zbvgf57cgUTjs7CHRsqTxli9ICklrTACEw/s1600/305_0035.JPG", lat: 30.45, lon: 78.08 },
    { name: "Tehri Lake", img: "https://ghughuti.org/wp-content/uploads/2024/02/tehri-dam-lake-site.png", lat: 30.38, lon: 78.48 },
    { name: "Nainital", img: "https://www.easeindiatrip.com/blog/wp-content/uploads/2025/01/Naini-Lake-Nainital.jpg", lat: 29.38, lon: 79.46 },
  ],
  shopping: [
    { name: "Paltan Bazaar", img: "https://images.herzindagi.info/image/2022/Sep/Paltan-Bazar-Famous-For.jpg", lat: 30.32, lon: 78.03 },
    { name: "Rajpur Road", img: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/29/bc/70/c5/hyatt-centric-rajpur.jpg?w=1400&h=-1&s=1", lat: 30.37, lon: 78.08 },
    { name: "Mall Road Mussoorie", img: "https://www.triphippies.com/wp-content/uploads/2025/04/Mall-Road-Mussoorie.webp", lat: 30.45, lon: 78.08 },
    { name: "Tibetan Market", img: "https://c8.alamy.com/comp/J0YPMN/lhasa-market-tibet-J0YPMN.jpg", lat: 30.32, lon: 78.04 },
  ],
};

const categoryEmojis = {
  cultural: "🏛️",
  adventure: "🏔️",
  photography: "📸",
  shopping: "🛍️",
};

const getDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  return (R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))).toFixed(1);
};

export default function TripPlanner() {
  const [category, setCategory] = useState("cultural");
  const [userLocation, setUserLocation] = useState(null);
  const [animating, setAnimating] = useState(false);
  const router = useRouter();

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => setUserLocation({ lat: pos.coords.latitude, lon: pos.coords.longitude }),
      () => setUserLocation({ lat: 30.3165, lon: 78.0322 })
    );
  }, []);

  // Category change with animation
  const handleCategoryChange = (cat) => {
    if (cat === category) return;
    setAnimating(true);
    setTimeout(() => {
      setCategory(cat);
      setAnimating(false);
    }, 300);
  };

  // Explore button → search page
  const handleExplore = (dest) => {
    const today = new Date();
    const checkIn = today.toISOString().split("T")[0];
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const checkOut = tomorrow.toISOString().split("T")[0];

    router.push(
      `/search?destination=${dest.name}&checkIn=${checkIn}&checkOut=${checkOut}&adults=2&children=0&rooms=1&childrenAges=[]`
    );
  };

  return (
    <section className="px-6 md:px-10 py-20 bg-gradient-to-br from-blue-50 to-indigo-50">

      {/* Header */}
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-2">
          Plan Your Next Escape 🌍
        </h2>
        <p className="text-gray-600 text-lg md:text-xl">
          Choose a vibe & discover beautiful places near you
        </p>
      </div>

      {/* Category Pills */}
      <div className="flex justify-center gap-4 flex-wrap mb-12">
        {Object.keys(destinationsData).map((cat) => (
          <button
            key={cat}
            onClick={() => handleCategoryChange(cat)}
            className={`px-6 py-2 rounded-full text-sm font-semibold capitalize transition-all duration-300
              ${category === cat
                ? "bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg scale-105"
                : "bg-white/70 text-gray-700 hover:bg-blue-100 hover:text-blue-800"
              }`}
          >
            {categoryEmojis[cat]} {cat}
          </button>
        ))}
      </div>

      {/* Destination Cards */}
      <div
        className={`max-w-7xl mx-auto grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 transition-opacity duration-300 ${
          animating ? "opacity-0" : "opacity-100"
        }`}
      >
        {destinationsData[category].map((dest) => {
          const distance = userLocation
            ? getDistance(userLocation.lat, userLocation.lon, dest.lat, dest.lon)
            : "?";

          return (
            <div
              key={dest.name}
              className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 hover:scale-105 group"
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden rounded-t-3xl">
                <img
                  src={dest.img}
                  alt={dest.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                {/* Category badge */}
                <div className="absolute top-3 left-3 bg-white/90 text-blue-700 text-xs font-bold px-2 py-1 rounded-full capitalize">
                  {categoryEmojis[category]} {category}
                </div>

                <h3 className="absolute bottom-4 left-4 text-white text-lg font-bold drop-shadow-lg">
                  {dest.name}
                </h3>
              </div>

              {/* Info */}
              <div className="p-4 flex justify-between items-center">
                <span className="text-sm text-gray-500">📍 {distance} km away</span>
                <button
                  onClick={() => handleExplore(dest)}
                  className="px-4 py-1.5 text-xs font-semibold rounded-full bg-blue-600 text-white hover:bg-blue-700 active:scale-95 transition-all"
                >
                  Explore →
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}