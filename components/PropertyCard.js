export default function PropertyCard({ item, onBook }) {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-gray-100">
      
      <div className="h-2 bg-gradient-to-r from-blue-500 to-cyan-400" />
      
      <div className="p-6">
        {/* Name & Location */}
        <div className="flex justify-between items-start mb-4">
          <div>
            <h2 className="text-xl font-bold text-gray-900">{item.name}</h2>
            <p className="text-gray-400 text-sm mt-1">📍 {item.location}</p>
          </div>
          {item.rating && (
            <div className="bg-yellow-50 border border-yellow-200 text-yellow-700 font-bold text-sm px-3 py-1 rounded-full">
              ⭐ {item.rating}
            </div>
          )}
        </div>

        {/* Price */}
        <div className="bg-blue-50 rounded-xl px-4 py-3 mb-4">
          <p className="text-xs text-blue-400 font-medium">Price per night</p>
          <p className="text-2xl font-bold text-blue-700">
            ₹ {item.price ? Number(item.price).toLocaleString("en-IN") : "N/A"}
            <span className="text-sm font-normal text-blue-400"> / night</span>
          </p>
        </div>

        {/* Guests */}
        <div className="flex gap-4 text-sm text-gray-600 mb-4">
          <div className="flex items-center gap-1">
            <span>👤</span>
            <span>Max Adults: <strong>{item.maxAdults ?? "-"}</strong></span>
          </div>
          <div className="flex items-center gap-1">
            <span>👶</span>
            <span>Children: <strong>{item.maxChildren ?? "-"}</strong></span>
          </div>
        </div>

        {/* Amenities */}
        <div className="flex flex-wrap gap-2">
          {item.freeWifi && (
            <span className="bg-green-50 border border-green-200 text-green-700 text-xs font-medium px-3 py-1 rounded-full">
              📶 Free WiFi
            </span>
          )}
          {item.balcony && (
            <span className="bg-sky-50 border border-sky-200 text-sky-700 text-xs font-medium px-3 py-1 rounded-full">
              🌿 Balcony
            </span>
          )}
          {item.roomService && (
            <span className="bg-amber-50 border border-amber-200 text-amber-700 text-xs font-medium px-3 py-1 rounded-full">
              🛎️ Room Service
            </span>
          )}
        </div>

        {/* Book Button */}
        <button
          onClick={() => onBook(item)}
          className="w-full mt-5 bg-blue-600 hover:bg-blue-700 active:scale-95 transition-all text-white font-semibold py-3 rounded-xl"
        >
          Book Now →
        </button>
      </div>
    </div>
  );
}