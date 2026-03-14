export default function PriceSummary({ price, checkIn, checkOut }) {
  const totalNights =
    checkIn && checkOut
      ? Math.max(
          0,
          Math.round(
            (new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24)
          )
        )
      : 0;

  const totalPrice = Number(price) * totalNights;

  if (totalNights <= 0) return null;

  return (
    <div className="bg-blue-50 border border-blue-100 rounded-xl px-4 py-3 mb-5">
      <div className="flex justify-between text-sm text-gray-600 mb-1">
        <span>₹ {Number(price).toLocaleString("en-IN")} × {totalNights} nights</span>
        <span>₹ {totalPrice.toLocaleString("en-IN")}</span>
      </div>
      <div className="flex justify-between font-bold text-blue-700 text-lg">
        <span>Total</span>
        <span>₹ {totalPrice.toLocaleString("en-IN")}</span>
      </div>
    </div>
  );
}