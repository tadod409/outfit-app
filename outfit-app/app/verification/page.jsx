'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Verification() {
  const router = useRouter();
  const [otp, setOtp] = useState(['', '', '', '']);

  const handleChange = (element, index) => {
    if (isNaN(element.value)) return false;
    setOtp([...otp.map((d, idx) => (idx === index ? element.value : d))]);
    if (element.nextSibling && element.value) {
      element.nextSibling.focus();
    }
  };

  return (
    <div
      dir="ltr"
      className="min-h-screen flex items-center justify-center p-2 md:p-4 font-sans bg-gradient-to-br from-[#00B4DB] via-[#4F7DFF] to-[#AF50FD]"
    >
      
      <div className="w-full max-w-4xl flex flex-col md:flex-row items-center justify-between gap-6">

        <div className="bg-white rounded-[40px] shadow-2xl w-full md:w-[340px] p-6 lg:p-8 flex flex-col justify-center items-center relative">

          <button
            onClick={() => router.push('/signup')}
            className="absolute top-6 left-6 text-gray-400 hover:text-gray-700 transition">           
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path>
            </svg>
          </button>

          <div className="w-full max-w-[280px] mt-2">

            <div className="flex justify-center mb-6">
              <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-[#AF50FD] to-[#00B4DB] flex items-center justify-center relative shadow-md">
                <span className="text-white text-3xl font-serif mt-1">O</span>
                <span className="absolute top-2 right-3 text-white text-sm">✦</span>
              </div>
            </div>

            <h2 className="text-center text-[#7161FF] text-[18px] mb-6 font-bold tracking-wide">
              Verification Code
            </h2>

            <form className="space-y-6">

              <div className="flex justify-center gap-1.5 md:gap-2" dir="ltr">
                {otp.map((data, index) => (
                  <input
                    className="w-8 h-10 md:w-10 md:h-12 text-center text-xl font-bold text-gray-900 bg-gray-50/50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#7161FF] focus:ring-2 focus:ring-[#7161FF] transition shadow-sm"
                    type="text"
                    name="otp"
                    maxLength="1"
                    key={index}
                    value={data}
                    onChange={(e) => handleChange(e.target, index)}
                    onFocus={(e) => e.target.select()}
                  />
                ))}
              </div>

              <div className="text-center">
                <button
                  type="button"
                  onClick={() => alert("Code Resent!")}
                  className="text-[14px] text-[#7161FF] font-bold hover:underline transition active:scale-95"
                >
                  Resend code
                </button>
              </div>

              <button
                type="button"
                className="w-full bg-gradient-to-r from-[#00B4DB] to-[#AF50FD] text-white font-bold py-3 rounded-full shadow-lg hover:opacity-90 transition duration-300 text-base mt-2"
              >
                Verify
              </button>

            </form>

          </div>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center relative hidden md:flex">

          <img
            src="f39bc4e7e35f1f84ea45b044ef4fd703.png"
            alt="App Mockup"
            className="w-[240px] md:w-[300px] drop-shadow-2xl"
          />

          <p className="mt-6 text-white text-base font-semibold tracking-wide">
            Get the app
          </p>

          <div className="flex gap-3 mt-4">
            <a href="#" className="hover:opacity-80 transition transform hover:scale-105">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg"
                className="h-[32px]"
                alt="App Store"
              />
            </a>
            <a href="#" className="hover:opacity-80 transition transform hover:scale-105">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                className="h-[32px]"
                alt="Google Play"
              />
            </a>
          </div>

        </div>

      </div>
    </div>
  );
}