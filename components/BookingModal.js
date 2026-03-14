"use client";

import { useState } from "react";
import { db, auth } from "@/lib/firebase";
import { collection, addDoc, Timestamp } from "firebase/firestore";
import PriceSummary from "@/components/PriceSummary";

export default function BookingModal({ property, onClose, checkInParam, checkOutParam, adultsParam, childrenParam, roomsParam }) {
  const [checkIn, setCheckIn] = useState(checkInParam || "");
  const [checkOut, setCheckOut] = useState(checkOutParam || "");
  const [adults, setAdults] = useState(adultsParam || 1);
  const [children, setChildren] = useState(childrenParam || 0);
  const [rooms, setRooms] = useState(roomsParam || 1);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const totalNights =
    checkIn && checkOut
      ? Math.max(
          0,
          Math.round(
            (new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24)
          )
        )
      : 0;

  const totalPrice = Number(property.price) * totalNights;

  const handleBooking = async () => {
    const user = auth.currentUser;

    if (!user) {
      alert("Please login to book!");
      return;
    }

    if (!checkIn || !checkOut) {
      alert("Please select check-in and check-out dates");
      return;
    }

    if (totalNights <= 0) {
      alert("Check-out must be after check-in");
      return;
    }

    setBookingLoading(true);

    try {
      await addDoc(collection(db, "bookings"), {
        propertyId: property.id,
        propertyName: property.name,
        propertyLocation: property.location,
        userId: user.uid,
        userEmail: user.email,
        userName: user.displayName || "Guest",
        checkIn,
        checkOut,
        adults,
        children,
        rooms,
        totalNights,
        pricePerNight: Number(property.price),
        totalPrice,
        status: "confirmed",
        createdAt: Timestamp.now(),
      });

      setBookingSuccess(true);
    } catch (error) {
      console.error("Booking error:", error);
      alert("Something went wrong. Please try again.");
    }

    setBookingLoading(false);
  };

  if (!property) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 relative">

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 text-xl font-bold"
        >
          ✕
        </button>

        {bookingSuccess ? (
          <div className="text-center py-6">
            <div className="text-6xl mb-4">🎉</div>
            <h2 className="text-2xl font-bold text-green-600 mb-2">Booking Confirmed!</h2>
            <p className="text-gray-500 mb-1">{property.name}</p>
            <p className="text-gray-500 mb-1">📅 {checkIn} → {checkOut}</p>
            <p className="text-gray-500 mb-4">🌙 {totalNights} nights</p>
            <div className="bg-green-50 border border-green-200 rounded-xl px-4 py-3 mb-6">
              <p className="text-green-700 font-bold text-xl">
                Total: ₹ {totalPrice.toLocaleString("en-IN")}
              </p>
            </div>
            <button
              onClick={onClose}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <h2 className="text-xl font-bold text-gray-900 mb-1">Book Property</h2>
            <p className="text-gray-400 text-sm mb-5">📍 {property.name}, {property.location}</p>

            <div className="grid grid-cols-2 gap-3 mb-4">
              <div>
                <label className="text-xs text-gray-500 font-medium">Check-in</label>
                <input
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="w-full mt-1 border border-gray-200 rounded-xl px-3 py-2 text-gray-800 text-sm outline-none focus:border-blue-400"
                />
              </div>
              <div>
                <label className="text-xs text-gray-500 font-medium">Check-out</label>
                <input
                  type="date"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full mt-1 border border-gray-200 rounded-xl px-3 py-2 text-gray-800 text-sm outline-none focus:border-blue-400"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 mb-5">
              <div>
                <label className="text-xs text-gray-500 font-medium">Adults</label>
                <input
                  type="number"
                  min={1}
                  max={property.maxAdults || 10}
                  value={adults}
                  onChange={(e) => setAdults(Number(e.target.value))}
                  className="w-full mt-1 border border-gray-200 rounded-xl px-3 py-2 text-gray-800 text-sm outline-none focus:border-blue-400"
                />
              </div>
              <div>
                <label className="text-xs text-gray-500 font-medium">Children</label>
                <input
                  type="number"
                  min={0}
                  max={property.maxChildren || 10}
                  value={children}
                  onChange={(e) => setChildren(Number(e.target.value))}
                  className="w-full mt-1 border border-gray-200 rounded-xl px-3 py-2 text-gray-800 text-sm outline-none focus:border-blue-400"
                />
              </div>
              <div>
                <label className="text-xs text-gray-500 font-medium">Rooms</label>
                <input
                  type="number"
                  min={1}
                  value={rooms}
                  onChange={(e) => setRooms(Number(e.target.value))}
                  className="w-full mt-1 border border-gray-200 rounded-xl px-3 py-2 text-gray-800 text-sm outline-none focus:border-blue-400"
                />
              </div>
            </div>

            <PriceSummary
              price={property.price}
              checkIn={checkIn}
              checkOut={checkOut}
            />

            <button
              onClick={handleBooking}
              disabled={bookingLoading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 active:scale-95 transition-all text-white font-semibold py-3 rounded-xl"
            >
              {bookingLoading ? "Confirming..." : "Confirm Booking ✓"}
            </button>
          </>
        )}
      </div>
    </div>
  );
}