'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';


export default function FavoriteBrands() {
      const router = useRouter();

  const [selectedBrands, setSelectedBrands] = useState([]);

  const brands = [
    { name: 'Nike', logo: '/50ad14d3eb5da71946643d442f2cafab.png' },
    { name: 'Adidas', logo: '/900f35ee46e1478613eac7bfe95c8ece.png' },
    { name: 'Zara', logo: '/902286a88996021217f10ec2c2892ce2.png' },
    { name: 'H&M', logo: '/7a5d6e375c738a3557a8befff1009f38.png' },
    { name: 'Gucci', logo: '/d4f25b4b1480eaaa2ae85868356f1b29.png' },
    { name: 'Prada', logo: '/1174de02a96d342e88c645d584116c7a.png' },
    { name: 'Puma', logo: '/43a0a2c9d24f67892f9e555191281f6b.png' },
    { name: "Levi's", logo: '/ed48058bff83b47e769f4c86b8eac1f6.png' },
    { name: 'Calvin Klein', logo: '/b2bc8559c48b8aad2de403439f31309b.png' },
    { name: 'Vans', logo: '/7a5d6e375c738a3557a8befff1009f38.png' },
    { name: 'New Balance', logo: '/1174de02a96d342e88c645d584116c7a.png' },
    { name: 'Dior', logo: '/4ce6e1585052dfe8e593c370aac405b9.png' },
  ];

  const toggleBrand = (brand) => {
    setSelectedBrands((prev) =>
      prev.includes(brand)
        ? prev.filter((b) => b !== brand)
        : [...prev, brand]
    );
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 md:p-8 font-sans bg-gradient-to-br from-[#00B4DB] via-[#4F7DFF] to-[#AF50FD]">
    

      <div className="w-full max-w-[800px] h-[450px] bg-white rounded-[40px] shadow-2xl relative flex flex-col items-center overflow-hidden">

        <button
          onClick={() => router.push("/onboarding/size2")}
          className="absolute left-[35px] bottom-[28px] text-[16px] font-bold text-[#B0B0B0] hover:text-[#7161FF] transition"
        >
          Back
        </button>

        <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-[#2AA8EA] to-[#AF50FD] flex items-center justify-center mt-8 mb-3 shadow-md relative">
          <span className="text-white text-2xl font-serif mt-1">O</span>
          <span className="absolute top-1.5 right-2 text-white text-sm">✦</span>
        </div>

        <h2 className="text-[#7161FF] text-[22px] font-bold tracking-wide mb-8">
          Select your favorite brands
        </h2>

        <div className="grid grid-cols-6 gap-[12px]">

          {brands.map((brand) => (
            <button
              key={brand.name}
              onClick={() => toggleBrand(brand.name)}
              className={`relative flex items-center justify-center w-[95px] h-[78px] rounded-md border transition-all duration-300
                ${
                  selectedBrands.includes(brand.name)
                    ? 'border-[3px] border-[#AF50FD] bg-[#AF50FD]/5 shadow-md'
                    : 'border-gray-200 bg-white hover:bg-gray-50'
                }
              `}
            >
              <img
                src={brand.logo}
                alt={brand.name}
                className="max-h-[42px] max-w-[75px] object-contain"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'block';
                }}
              />

              <span className="hidden text-xs text-gray-400 font-semibold">
                {brand.name}
              </span>
            </button>
          ))}

        </div>

        <button 
        onClick={() => router.push("/home")}
        className="absolute right-[35px] bottom-[25px] w-[135px] h-[42px] rounded-full text-white text-[16px] font-bold bg-gradient-to-r from-[#15B4E5] to-[#AD50FB] hover:opacity-90 active:scale-95 transition shadow-lg">
          Continue
        </button>

      </div>
    </div>
  );
}