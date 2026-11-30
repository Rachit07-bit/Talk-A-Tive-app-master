import React, { useState } from 'react';
import SignInCard from './SignInCard';
import Content from './Content';
import SignUp from './SignUp';
import { useAuthStore } from '../../store/useAuthStore';

export default function SignInSide() {

  const {signin}=useAuthStore();
  return (
  
      <div className="min-h-screen w-full flex items-center justify-center px-4 relative bg-base-200">
        {/* Background gradient */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-base-100 to-base-300 dark:from-[#0f172a] dark:to-[#1e293b]" />

        {/* Content layout */}
        <div className="flex flex-col-reverse md:flex-row items-center justify-center gap-12 max-w-6xl w-full">
          {/* Left: Info / Feature Content */}
          <div className="w-full md:w-1/2">
            <Content />
          </div>

          {/* Right: SignInCard */}
          <div className="w-full md:w-1/2">
            {signin?<SignInCard />:<SignUp/>}
          </div>
        </div>
      </div>

  );
}
