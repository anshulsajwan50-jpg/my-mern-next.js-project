 {/* SEARCH CARD */}
        <div className="absolute left-1/2 -bottom-10 md:-bottom-14 -translate-x-1/2 w-[92%]">
          <div className="bg-white text-black rounded-2xl shadow-2xl flex flex-col md:flex-row overflow-hidden">
            <div className="flex-1 p-4 border-b md:border-b-0 md:border-r">
              <label className="text-xs text-gray-500">Destination</label>
              <input
                type="text"
                placeholder="Where are you going?"
                className="w-full mt-1 outline-none text-sm focus:ring-2 focus:ring-blue-500 rounded px-1"
              />
            </div>

            <div className="flex-1 p-4 border-b md:border-b-0 md:border-r">
              <label className="text-xs text-gray-500">Dates</label>
              <input
                type="text"
                placeholder="Check-in — Check-out"
                className="w-full mt-1 outline-none text-sm focus:ring-2 focus:ring-blue-500 rounded px-1"
              />
            </div>

            <div className="flex-1 p-4 border-b md:border-b-0 md:border-r">
              <label className="text-xs text-gray-500">Guests</label>
              <input
                type="text"
                placeholder="2 adults · 1 room"
                className="w-full mt-1 outline-none text-sm focus:ring-2 focus:ring-blue-500 rounded px-1"
              />
            </div>

            <button className="bg-blue-600 text-white px-10 py-4 md:py-0 text-lg font-semibold hover:bg-blue-700 transition">
              Search
            </button>
          </div>
        </div>