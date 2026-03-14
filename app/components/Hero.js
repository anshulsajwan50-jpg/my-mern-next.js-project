"use client";
import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { auth } from "@/lib/firebase";

const POPULAR_DESTINATIONS = [
  "Nainital", "Mussoorie", "Rishikesh", "Haridwar",
  "Dehradun", "Almora", "Jim Corbett", "Auli", "Kedarnath"
];

const Hero = () => {
  const router = useRouter();
  const dropdownRef = useRef(null);

  const [destination, setDestination] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [showGuests, setShowGuests] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [recentSearches, setRecentSearches] = useState([]);

  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [rooms, setRooms] = useState(1);
  const [childrenAges, setChildrenAges] = useState([]);

  const today = new Date().toISOString().split("T")[0];

  useEffect(() => {
    const saved = localStorage.getItem("recentSearches");
    if (saved) setRecentSearches(JSON.parse(saved));
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredSuggestions = destination
    ? POPULAR_DESTINATIONS.filter((d) =>
        d.toLowerCase().includes(destination.toLowerCase())
      )
    : POPULAR_DESTINATIONS;

  const handleSuggestionClick = (name) => {
    setDestination(name);
    setShowSuggestions(false);
  };

  const saveRecentSearch = (dest) => {
    const updated = [dest, ...recentSearches.filter((r) => r !== dest)].slice(0, 5);
    setRecentSearches(updated);
    localStorage.setItem("recentSearches", JSON.stringify(updated));
  };

  const handleChildrenChange = (value) => {
    const newValue = Math.max(0, value);
    setChildren(newValue);
    if (newValue > childrenAges.length) {
      const diff = newValue - childrenAges.length;
      setChildrenAges([...childrenAges, ...Array(diff).fill(12)]);
    } else {
      setChildrenAges(childrenAges.slice(0, newValue));
    }
  };

  const handleAgeChange = (index, age) => {
    const updated = [...childrenAges];
    updated[index] = Number(age);
    setChildrenAges(updated);
  };

  const handleSearch = () => {
    const user = auth.currentUser;
    if (!user) { router.push("/login"); return; }
    if (!destination) { alert("Please enter destination"); return; }
    if (!checkIn || !checkOut) { alert("Please select check-in and check-out dates"); return; }
    if (new Date(checkOut) <= new Date(checkIn)) { alert("Check-out must be after check-in"); return; }
    saveRecentSearch(destination);
    router.push(
      `/search?destination=${destination}&checkIn=${checkIn}&checkOut=${checkOut}&adults=${adults}&children=${children}&rooms=${rooms}&childrenAges=${JSON.stringify(childrenAges)}`
    );
  };

  return (
    <section className="bg-gradient-to-b from-blue-900 to-blue-800 text-white pb-20">
      <div className="max-w-7xl mx-auto px-6 pt-8">
        <div className="flex gap-4">
          <button className="px-5 py-2.5 bg-white/10 backdrop-blur-md border border-white/30 rounded-full text-sm font-medium hover:bg-white hover:text-blue-800 transition">
            Attractions
          </button>
          <button className="px-5 py-2.5 bg-white/10 backdrop-blur-md border border-white/30 rounded-full text-sm font-medium hover:bg-white hover:text-blue-800 transition">
            Airport taxis
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <h1 className="text-5xl font-bold mb-4">Find your next stay</h1>
        <p className="text-xl text-blue-200">Search deals on hotels, homes and much more</p>
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-50">
        <div className="flex flex-col md:flex-row bg-white rounded-2xl shadow-2xl border-4 border-yellow-400 items-stretch overflow-visible">

          {/* Destination */}
          <div className="flex-1 px-5 py-4 border-b md:border-b-0 md:border-r relative" ref={dropdownRef}>
            <p className="text-xs text-gray-400 font-medium">Destination</p>
            <input
              type="text"
              placeholder="Where are you going?"
              value={destination}
              onChange={(e) => { setDestination(e.target.value); setShowSuggestions(true); }}
              onFocus={() => setShowSuggestions(true)}
              className="w-full text-gray-900 font-semibold outline-none bg-transparent"
            />

            {/* ✨ Modern Suggestion Dropdown */}
            {showSuggestions && (
              <div className="absolute top-full left-0 mt-3 w-80 bg-white/95 backdrop-blur-xl rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.18)] border border-gray-100 z-50 overflow-hidden">

                {/* Recent Searches */}
                {recentSearches.length > 0 && (
                  <div className="px-4 pt-4 pb-2">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-5 h-5 rounded-full bg-orange-100 flex items-center justify-center">
                        <span className="text-xs">🕐</span>
                      </div>
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                        Recent
                      </p>
                    </div>
                    <div className="space-y-1">
                      {recentSearches.map((recent) => (
                        <div
                          key={recent}
                          onClick={() => handleSuggestionClick(recent)}
                          className="group flex items-center gap-3 px-3 py-2.5 hover:bg-blue-50 rounded-xl cursor-pointer transition-all duration-150"
                        >
                          <div className="w-8 h-8 rounded-lg bg-orange-50 border border-orange-100 flex items-center justify-center flex-shrink-0">
                            <span className="text-sm">🕐</span>
                          </div>
                          <span className="text-gray-800 font-semibold text-sm group-hover:text-blue-700 transition-colors">
                            {recent}
                          </span>
                          <span className="ml-auto text-xs text-gray-300 group-hover:text-blue-400">→</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Divider */}
                {recentSearches.length > 0 && (
                  <div className="mx-4 border-t border-gray-100 my-1" />
                )}

                {/* Popular Destinations */}
                <div className="px-4 pt-2 pb-4">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-5 h-5 rounded-full bg-red-100 flex items-center justify-center">
                      <span className="text-xs">🔥</span>
                    </div>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                      Popular
                    </p>
                  </div>

                  <div className="space-y-1">
                    {filteredSuggestions.map((dest) => (
                      <div
                        key={dest}
                        onClick={() => handleSuggestionClick(dest)}
                        className="group flex items-center gap-3 px-3 py-2.5 hover:bg-blue-50 rounded-xl cursor-pointer transition-all duration-150"
                      >
                        <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center flex-shrink-0">
                          <span className="text-sm"></span>
                        </div>
                        <div>
                          <span className="text-gray-800 font-semibold text-sm group-hover:text-blue-700 transition-colors">
                            {dest}
                          </span>
                          <p className="text-xs text-gray-400">Uttarakhand, India</p>
                        </div>
                        <span className="ml-auto text-xs text-gray-300 group-hover:text-blue-400">→</span>
                      </div>
                    ))}

                    {filteredSuggestions.length === 0 && (
                      <div className="text-center py-4">
                        <p className="text-2xl mb-1">🔍</p>
                        <p className="text-gray-400 text-sm">No destinations found</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Dates */}
          <div className="flex-1 px-5 py-4 border-b md:border-b-0 md:border-r">
            <p className="text-xs text-gray-400 font-medium">Check-in — Check-out</p>
            <div className="flex gap-2 mt-1">
              <input
                type="date"
                value={checkIn}
                min={today}
                onChange={(e) => {
                  const newCheckIn = e.target.value;
                  setCheckIn(newCheckIn);
                  if (checkOut && new Date(checkOut) <= new Date(newCheckIn)) setCheckOut("");
                }}
                className="text-gray-900 font-semibold outline-none bg-transparent"
              />
              <span className="text-gray-400">—</span>
              <input
                type="date"
                value={checkOut}
                min={checkIn || today}
                onChange={(e) => setCheckOut(e.target.value)}
                className="text-gray-900 font-semibold outline-none bg-transparent"
              />
            </div>
          </div>

          {/* Guests */}
          <div
            className="relative flex-1 px-5 py-4 border-b md:border-b-0 md:border-r cursor-pointer"
            onClick={() => setShowGuests((prev) => !prev)}
          >
            <p className="text-xs text-gray-400 font-medium">Rooms and occupancy</p>
            <p className="text-gray-900 font-semibold">
              {adults} adults · {children} children · {rooms} rooms
            </p>

            {showGuests && (
              <div
                className="absolute top-full left-0 mt-4 w-96 bg-white rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.15)] p-6 z-50"
                onClick={(e) => e.stopPropagation()}
              >
                <GuestRow label="Adults" value={adults} setValue={setAdults} min={1} />
                <div className="border-t my-5"></div>
                <GuestRow label="Children" sub="Ages 0 - 17" value={children} setValue={handleChildrenChange} min={0} />
                {children > 0 && (
                  <div className="mt-4 space-y-3">
                    {childrenAges.map((age, index) => (
                      <div key={index}>
                        <label className="text-sm text-gray-600">Child {index + 1} age</label>
                        <select
                          value={age}
                          onChange={(e) => handleAgeChange(index, e.target.value)}
                          className="w-full mt-1 border rounded-lg px-3 py-2 text-gray-800"
                        >
                          {Array.from({ length: 18 }, (_, i) => (
                            <option key={i} value={i}>{i} years old</option>
                          ))}
                        </select>
                      </div>
                    ))}
                  </div>
                )}
                <div className="border-t my-5"></div>
                <GuestRow label="Rooms" value={rooms} setValue={setRooms} min={1} />
                <button
                  onClick={() => setShowGuests(false)}
                  className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-xl transition"
                >
                  Done
                </button>
              </div>
            )}
          </div>

          {/* Search Button */}
          <div className="flex">
            <button
              onClick={handleSearch}
              className="h-full px-12 flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-r-2xl transition"
            >
              Search
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const GuestRow = ({ label, sub, value, setValue, min }) => {
  return (
    <div className="flex justify-between items-center">
      <div>
        <p className="font-semibold text-gray-900">{label}</p>
        {sub && <p className="text-sm text-gray-400">{sub}</p>}
      </div>
      <div className="flex items-center gap-4">
        <button
          onClick={(e) => { e.stopPropagation(); if (value > min) setValue(value - 1); }}
          className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-300 text-lg font-semibold text-gray-700 hover:bg-gray-100 transition"
        >−</button>
        <span className="w-6 text-center font-semibold text-gray-900">{value}</span>
        <button
          onClick={(e) => { e.stopPropagation(); setValue(value + 1); }}
          className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-300 text-lg font-semibold text-gray-700 hover:bg-gray-100 transition"
        >+</button>
      </div>
    </div>
  );
};

export default Hero;