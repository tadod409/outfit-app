'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function SelectSize() {
const router = useRouter();
  const shoeSizes = ['36', '37', '38', '39', '40', '41', '42', '43', '44', '45', '46', '47'];
  const shirtSizes = ['S', 'M', 'L', 'XL', '2XL', '3XL', '4XL', '5XL', '6XL', '7XL'];

  const [selectedShoe, setSelectedShoe] = useState('39');
  const [selectedShirt, setSelectedShirt] = useState('XL');

  return (
    <div
      dir="ltr"
      className="min-h-screen flex items-center justify-center p-4 md:p-8 font-sans bg-gradient-to-br from-[#00B4DB] via-[#4F7DFF] to-[#AF50FD]"
    >
      <div className="w-full max-w-[800px] h-[450px] bg-white rounded-[40px] shadow-2xl relative overflow-hidden">
        
        <div className="absolute left-1/2 top-[65px] h-[190px] w-px bg-gray-300" />

        <div className="absolute left-[55px] top-[30px] flex flex-col items-center">
          <img
            src="/f39bc4e7e35f1f84ea45b044ef4fd1.png"
            alt="shoe"
            className="w-[125px] mb-2"
          />

          <h2 className="text-[18px] font-semibold text-[#7161FF] mb-5">
            Select your size
          </h2>

          <div className="grid grid-cols-6 gap-[8px]">
            {shoeSizes.map((size) => (
              <button
                key={size}
                onClick={() => setSelectedShoe(size)}
                className={`
                  w-[42px]
                  h-[38px]
                  rounded-md
                  text-[14px]
                  font-semibold
                  transition-all
                  ${
                    selectedShoe === size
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

        <div className="absolute right-[55px] top-[30px] flex flex-col items-center">
          <img
            src="/f39bc4e7e35f1f84ea45b044ef4fd2.png"
            alt="shirt"
            className="w-[90px] mb-2"
          />

          <h2 className="text-[18px] font-semibold text-[#7161FF] mb-5">
            Select Shirt Size
          </h2>

          <div className="w-[300px]">
            <div className="grid grid-cols-6 gap-[8px]">
              {shirtSizes.slice(0, 6).map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedShirt(size)}
                  className={`
                    w-[42px]
                    h-[38px]
                    rounded-md
                    text-[13px]
                    font-semibold
                    transition-all
                    ${
                      selectedShirt === size
                        ? 'bg-gradient-to-b from-[#2aa8ea] to-[#af50fd] text-white shadow-md'
                        : 'text-gray-800 bg-gray-50 hover:bg-gray-100 border border-gray-100'
                    }
                  `}
                >
                  {size}
                </button>
              ))}
            </div>

            <div className="flex justify-center gap-[8px] mt-[8px]">
              {shirtSizes.slice(6).map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedShirt(size)}
                  className={`
                    w-[42px]
                    h-[38px]
                    rounded-md
                    text-[13px]
                    font-semibold
                    transition-all
                    ${
                      selectedShirt === size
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
        </div>

        <button
          type="button"
          onClick={() => router.push('/verification')}
          className="absolute left-[35px] bottom-[28px] text-[16px] font-bold text-[#B0B0B0] hover:text-[#7161FF] transition">
          Back
        </button>

       <button
          type="button"
          onClick={() => router.push('/onboarding/size2')}
          className="absolute right-[35px] bottom-[25px] w-[135px] h-[42px] rounded-full text-white text-[16px] font-bold bg-gradient-to-r from-[#15B4E5] to-[#AD50FB] hover:opacity-90 active:scale-95 transition shadow-lg">
          Continue
        </button>

      </div>
    </div>
  );
}