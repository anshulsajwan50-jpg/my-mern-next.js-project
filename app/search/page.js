"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { collection, getDocs } from "firebase/firestore";
import PropertyCard from "@/components/PropertyCard";
import BookingModal from "@/components/BookingModal";

export default function SearchPage() {
  const params = useSearchParams();
  const destination = params.get("destination");
  const checkInParam = params.get("checkIn");
  const checkOutParam = params.get("checkOut");
  const adultsParam = Number(params.get("adults")) || 1;
  const childrenParam = Number(params.get("children")) || 0;
  const roomsParam = Number(params.get("rooms")) || 1;

  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProperty, setSelectedProperty] = useState(null);

  useEffect(() => {
    const fetchProperties = async () => {
      if (!destination) return;
      setLoading(true);
      const querySnapshot = await getDocs(collection(db, "properties"));
      let data = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      data = data.filter((item) =>
        item.location?.toLowerCase().includes(destination.toLowerCase())
      );
      setProperties(data);
      setLoading(false);
    };
    fetchProperties();
  }, [destination]);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-gray-500 font-medium">Finding best properties...</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Header */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-10 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-blue-300 text-sm font-medium mb-1">Search Results</p>
          <h1 className="text-3xl font-bold">Properties in {destination}</h1>
          <p className="text-blue-200 mt-1">{properties.length} properties found</p>
        </div>
      </div>

      {/* Cards */}
      <div className="max-w-6xl mx-auto px-6 py-10">
        {properties.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-5xl mb-4">🏠</p>
            <p className="text-xl font-semibold text-gray-700">No properties found</p>
            <p className="text-gray-400 mt-2">Try searching a different destination</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {properties.map((item) => (
              <PropertyCard
                key={item.id}
                item={item}
                onBook={setSelectedProperty}
              />
            ))}
          </div>
        )}
      </div>

      {/* Booking Modal */}
      {selectedProperty && (
        <BookingModal
          property={selectedProperty}
          onClose={() => setSelectedProperty(null)}
          checkInParam={checkInParam}
          checkOutParam={checkOutParam}
          adultsParam={adultsParam}
          childrenParam={childrenParam}
          roomsParam={roomsParam}
        />
      )}
    </div>
  );
}