'use client';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
import Link from 'next/link';

export default function Login() {
  const router = useRouter();
  
  const [formData, setFormData] = useState({
    phoneNumber: '',
    password: ''
  });
  
  const [errors, setErrors] = useState<Record<string, boolean>>({});

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: false }));
    }
  };

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    const { phoneNumber, password } = formData;
    let newErrors: Record<string, boolean> = {};

    if (!phoneNumber.trim()) newErrors.phoneNumber = true;
    if (!password) newErrors.password = true;

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    router.push('/onboarding');
  };

  const getInputClass = (fieldName: string) => {
    const baseClass = "w-full pl-10 pr-3 py-3 rounded-full border focus:outline-none focus:ring-2 text-sm text-gray-900 placeholder-gray-500 font-semibold bg-gray-50/50 transition";
    const normalClass = "border-gray-200 focus:border-[#7161FF] focus:ring-[#7161FF]";
    const errorClass = "border-red-500 focus:border-red-500 focus:ring-red-500/30";
    
    return `${baseClass} ${errors[fieldName] ? errorClass : normalClass}`;
  };

  return (
    <div
      dir="ltr"
      className="min-h-screen flex items-center justify-center p-2 md:p-4 font-sans bg-gradient-to-br from-[#00B4DB] via-[#4F7DFF] to-[#AF50FD]"
    >
      
      <div className="w-full max-w-5xl flex flex-col md:flex-row items-center justify-between gap-6">

        <div className="bg-white rounded-[32px] shadow-xl w-full md:w-[500px] p-5 lg:p-7 flex flex-col justify-center items-center">

          <div className="w-full max-w-[280px]">

            <div className="flex justify-center mb-5">
              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-[#AF50FD] to-[#00B4DB] flex items-center justify-center relative shadow-md">
                <span className="text-white text-4xl font-serif mt-1">O</span>
                <span className="absolute top-2 right-3 text-white text-sm">✦</span>
              </div>
            </div>

            <h2 className="text-center text-[#7161FF] text-[15px] mb-7 font-medium">
              Log in to your account
            </h2>

            <form onSubmit={handleLogin} className="space-y-3">

              <div className="relative flex items-center">
                <div className={`absolute left-4 ${errors.phoneNumber ? 'text-red-500' : 'text-gray-500'}`}>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"></path>
                  </svg>
                </div>
                <input
                  type="tel"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleInputChange}
                  className={getInputClass('phoneNumber')}
                  placeholder="Phone Number"
                />
              </div>

              <div className="relative flex items-center">
                <div className={`absolute left-4 ${errors.password ? 'text-red-500' : 'text-gray-500'}`}>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
                  </svg>
                </div>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className={getInputClass('password')}
                  placeholder="Password"
                />
              </div>

              <div className="text-center pt-1 pb-2">
                <Link href="#" className="text-[12px] text-[#7161FF] font-bold hover:underline">
                  Forget Password
                </Link>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-[#00B4DB] to-[#AF50FD] text-white font-bold py-3 rounded-full shadow-md hover:opacity-90 transition duration-300"
              >
                Login
              </button>

            </form>

            <div className="text-center mt-5">
              <p className="text-[12px] text-gray-500 font-medium">
                Don&apos;t have account? <Link href="/signup" className="text-[#7161FF] font-bold hover:underline cursor-pointer">Signup</Link>
              </p>
            </div>

            <div className="mt-6">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200"></div>
                </div>
                <div className="relative flex justify-center text-xs">
                  <span className="px-2 bg-white text-gray-500 font-medium">
                    Or Connect With
                  </span>
                </div>
              </div>

              <div className="mt-4 flex justify-center gap-2">

                <button
                  type="button"
                  className="flex justify-center items-center py-2 px-4 border border-gray-200 rounded-xl shadow-sm bg-[#F7F7F7] hover:bg-gray-100 transition w-1/2 active:scale-95"
                >
                  <span className="text-[#1877F2] font-bold text-xl mr-2">f</span>
                  <span className="text-gray-700 font-bold text-[12px]">Facebook</span>
                </button>

                <button
                  type="button"
                  className="flex justify-center items-center py-2 px-4 border border-gray-200 rounded-xl shadow-sm bg-[#F7F7F7] hover:bg-gray-100 transition w-1/2 active:scale-95"
                >
                  <svg className="w-4 h-4 mr-2" viewBox="0 0 48 48">
                    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.7 17.74 9.5 24 9.5z"></path>
                    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
                    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
                    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
                  </svg>
                  <span className="text-gray-700 font-bold text-[12px]">Google</span>
                </button>

              </div>
            </div>

          </div>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center relative">

          <img
            src="f39bc4e7e35f1f84ea45b044ef4fd703.png"
            alt="App preview showing interface"
            className="w-[260px] md:w-[320px] drop-shadow-2xl"
          />

          <p className="mt-5 text-white text-base font-semibold tracking-wide">
            Get the app
          </p>

          <div className="flex gap-3 mt-3">
            <Link href="#" className="hover:opacity-80 transition">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg"
                className="h-[34px]"
                alt="Download on the App Store"
              />
            </Link>
            <Link href="#" className="hover:opacity-80 transition">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                className="h-[34px]"
                alt="Get it on Google Play"
              />
            </Link>
          </div>

        </div>

      </div>
    </div>
  );
}