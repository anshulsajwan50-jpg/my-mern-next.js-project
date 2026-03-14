"use client";

const PropertyList = ({ properties }) => {
  console.log("PROPERTIES RECEIVED:", properties);

  if (!properties || properties.length === 0) {
    return <p>No Properties Found</p>;
  }

  return (
    <div className="flex-1 space-y-6">
      {properties.map((p) => {
        console.log("FULL PROPERTY DATA:", p);

        const imageUrl =
          p?.images && Array.isArray(p.images) && p.images.length > 0
            ? p.images[0]
            : null;

        return (
          <div
            key={p._id}
            className="border rounded-xl p-4 shadow bg-white"
          >
            {imageUrl ? (
              <img
                src={imageUrl}
                alt={p.name || "Property"}
                className="w-full h-48 object-cover rounded-lg"
              />
            ) : (
              <div className="w-full h-48 bg-gray-200 flex items-center justify-center rounded-lg">
                No Image Available
              </div>
            )}

            <h3 className="mt-2 font-semibold">
              {p.name || "No Name"}
            </h3>
          </div>
        );
      })}
    </div>
  );
};

export default PropertyList;