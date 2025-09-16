"use client";

import { useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { setCredentials } from "../../features/auth/authSlice";
import { motion } from "framer-motion";
import { FaSpinner } from "react-icons/fa";

export default function AuthCallback() {
  const searchParams = useSearchParams();
  const dispatch = useDispatch();
  const router = useRouter();

  useEffect(() => {
    const token = searchParams.get("token");
    if (token) {
      dispatch(setCredentials({ token}));
      localStorage.setItem("token", token);

      // Small delay for animation before redirect
      setTimeout(() => {
        router.push("/");
      }, 1500);
    }
  }, [searchParams, dispatch, router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md flex flex-col items-center"
      >
        {/* App Title */}
        <motion.h1
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          transition={{
            repeat: Infinity,
            repeatType: "reverse",
            duration: 1.2,
          }}
          className="text-3xl font-bold text-center mb-6 text-black"
        >
          SHOP.CO
        </motion.h1>

        {/* Loading Spinner */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
          className="mb-4"
        >
          <FaSpinner size={40} className="text-black" />
        </motion.div>

        {/* Message */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-gray-600 text-center"
        >
          Signing you in securely...  
          <br />
          Please wait while we redirect you.
        </motion.p>

        {/* Progress Bar */}
        <motion.div
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="h-1 bg-black rounded-full mt-6 w-full"
        />
      </motion.div>
    </div>
  );
}
