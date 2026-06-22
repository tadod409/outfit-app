'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function SelectSize2() {
  const router = useRouter();

  const [selectedSize, setSelectedSize] = useState('XL');

  const sizes = ['S', 'M', 'L', 'XL', '2XL', '3XL', '4XL', '5XL'];

  return (
    <div
      dir="ltr"
      className="min-h-screen flex items-center justify-center p-4 md:p-8 font-sans bg-gradient-to-br from-[#00B4DB] via-[#4F7DFF] to-[#AF50FD]"
    >
      <div className="w-full max-w-[800px] h-[450px] bg-white rounded-[40px] shadow-2xl relative overflow-hidden">

        <div className="absolute inset-0 flex flex-col items-center pt-[30px]">

          <img
            src="/193d067d9829e55b0abf154983d721e4.png"
            alt="Size Model"
            className="w-[110px] h-auto mb-3 object-contain"
            onError={(e) => {
              e.target.style.display = 'none';
            }}
          />

          <h2 className="text-[18px] font-semibold text-[#7161FF] mb-5">
            Select your Size
          </h2>

          <div className="grid grid-cols-4 gap-[8px]">
            {sizes.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => setSelectedSize(size)}
                className={`
                  w-[60px]
                  h-[42px]
                  rounded-md
                  text-[14px]
                  font-semibold
                  transition-all
                  ${
                    selectedSize === size
                      ? 'bg-gradient-to-b from-[#2aa8ea] to-[#af50fd] text-white shadow-md'
                      : 'text-gray-800 bg-gray-50 hover:bg-gray-100 border border-gray-100'
                  }
                `}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => router.push('/onboarding')}
          className="absolute left-[35px] bottom-[28px] text-[16px] font-bold text-[#B0B0B0] hover:text-[#7161FF] transition"
        >
          Back
        </button>

        <button
          type="button"
          onClick={() => router.push('/onboarding/brands')}
          className="absolute right-[35px] bottom-[25px] w-[135px] h-[42px] rounded-full text-white text-[16px] font-bold bg-gradient-to-r from-[#15B4E5] to-[#AD50FB] hover:opacity-90 active:scale-95 transition shadow-lg"
        >
          Continue
        </button>

      </div>
    </div>
  );
}