'use client';

import { AuthContext } from '@/Context/AuthContext';
import React, { useContext } from 'react';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';

export default function SocialLogin() {
  const { signInWithGoogle, signInWithGithub } = useContext(AuthContext);
  const router = useRouter();

  const handleSocialSignIn = async (providerFunction, providerName) => {
    try {
      await providerFunction();
      toast.success(`Signed in with ${providerName} successfully!`);
      router.push('/');
    } catch (err) {
      console.error(`${providerName} sign-in error:`, err);
      
      if (err.code === 'auth/unauthorized-domain') {
        toast.error(`Please try from an authorized domain. If this is localhost, refresh may help.`);
      } else {
        toast.error(err.message || `${providerName} sign-in failed`);
      }
    }
  };

  return (
    <div className="space-y-3">
      {/* GitHub Button */}
      <button
        onClick={() => handleSocialSignIn(signInWithGithub, 'GitHub')}
        type="button"
        className="w-full flex items-center justify-center gap-2 bg-black hover:bg-gray-900 text-white py-2.5 rounded-full transition duration-200"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" className="w-5 h-5 fill-current">
          <path d="M16 0.396c-8.839 0-16 7.167-16 16 0 7.073 4.584 13.068 10.937 15.183 0.803 0.151 1.093-0.344 1.093-0.772 0-0.38-0.009-1.385-0.015-2.719-4.453 0.964-5.391-2.151-5.391-2.151-0.729-1.844-1.781-2.339-1.781-2.339-1.448-0.989 0.115-0.968 0.115-0.968 1.604 0.109 2.448 1.645 2.448 1.645 1.427 2.448 3.744 1.74 4.661 1.328 0.14-1.031 0.557-1.74 1.011-2.135-3.552-0.401-7.287-1.776-7.287-7.907 0-1.751 0.62-3.177 1.645-4.297-0.177-0.401-0.719-2.031 0.141-4.235 0 0 1.339-0.427 4.4 1.641 1.281-0.355 2.641-0.532 4-0.541 1.36 0.009 2.719 0.187 4 0.541 3.043-2.068 4.381-1.641 4.381-1.641 0.859 2.204 0.317 3.833 0.161 4.235 1.015 1.12 1.635 2.547 1.635 4.297 0 6.145-3.74 7.5-7.296 7.891 0.556 0.479 1.077 1.464 1.077 2.959 0 2.14-0.020 3.864-0.020 4.385 0 0.416 0.28 0.916 1.104 0.755 6.4-2.093 10.979-8.093 10.979-15.156 0-8.833-7.161-16-16-16z"></path>
        </svg>
        Sign up with GitHub
      </button>

      {/* Google Button */}
      <button
        onClick={() => handleSocialSignIn(signInWithGoogle, 'Google')}
        type="button"
        className="w-full flex items-center gap-2 justify-center my-3 bg-white border border-gray-500/30 py-2.5 rounded-full text-gray-800 hover:bg-gray-50 transition duration-200"
      >
        <img
          className="h-4 w-4"
          src="https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/login/googleFavicon.png"
          alt="google logo"
        />
        Sign up with Google
      </button>
    </div>
  );
}