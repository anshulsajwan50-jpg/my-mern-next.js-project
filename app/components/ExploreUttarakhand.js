"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { db } from "@/lib/firebase";
import { collection, getDocs } from "firebase/firestore";

const destinations = [
  { name: "Dehradun", image: "https://www.clubmahindra.com/blog/images/Sightseeing-in-Dehradun-resized.jpg" },
  { name: "Mussoorie", image: "https://lp-cms-production.imgix.net/2019-06/GettyImages-450780651_full.jpg" },
  { name: "Nainital", image: "https://static.toiimg.com/photo/msid-79756603,width-96,height-65.cms" },
  { name: "Rishikesh", image: "https://1.bp.blogspot.com/-AnPUkSI5ftQ/XlumGtNjgSI/AAAAAAAAqz4/wibZh18XfYg3Bfrm9Ms4i0JcC-Kc78p-ACLcBGAsYHQ/s1600/20200124_151648-01.jpeg" },
  { name: "Haridwar", image: "https://www.tripsavvy.com/thmb/fgw_iw9biGishWDnU-8glH7UFH8=/2121x1414/filters:fill(auto,1)/GettyImages-450780637_Darkroom-1aa87b7388274f03a8bc49e7b2148f3a.jpg" },
  { name: "Almora", image: "https://peopleplaces.in/wp-content/uploads/2022/11/Sitlakhet-.jpg" },
  { name: "Jim Corbett", image: "https://static.toiimg.com/thumb/msid-116259337,width-748,height-499,resizemode=4,imgsize-127886/10-stunning-photos-from-Jim-Corbett-National-Park-you-need-to-see-right-now.jpg" },
];

const ExploreUttarakhand = () => {
  const router = useRouter();
  const [propertyCounts, setPropertyCounts] = useState({});

  useEffect(() => {
    const fetchCounts = async () => {
      const snapshot = await getDocs(collection(db, "properties"));
      const counts = {};
      snapshot.docs.forEach((doc) => {
        const loc = doc.data().location;
        if (loc) {
          counts[loc] = (counts[loc] || 0) + 1;
        }
      });
      setPropertyCounts(counts);
    };
    fetchCounts();
  }, []);

  const handleClick = (dest) => {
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
    <section className="py-12 px-6 md:px-10 bg-gray-50">
      <div className="mb-8 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Explore Uttarakhand</h2>
        <p className="text-gray-600 mt-2">These popular destinations have a lot to offer</p>
      </div>

      <div className="flex space-x-6 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100 scroll-smooth snap-x">
        {destinations.map((dest) => (
          <div
            key={dest.name}
            onClick={() => handleClick(dest)}
            className="flex-shrink-0 w-60 bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition cursor-pointer snap-start"
          >
            <div className="h-40 w-full relative">
              <Image src={dest.image} alt={dest.name} fill className="object-cover" />
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-lg text-gray-800">{dest.name}</h3>
              {/* ✅ Real Firestore count */}
              <p className="text-gray-500 mt-1">
                {propertyCounts[dest.name] ?? 0} properties
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ExploreUttarakhand;