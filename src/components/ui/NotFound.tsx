import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const NotFound: React.FC = () => {
  return (
    <div className="relative min-h-screen w-full bg-white flex items-center justify-center overflow-hidden px-6">

      {/* Background gradient blobs */}
      <div className="absolute inset-0 -z-10 overflow-hidden">

        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-400/20 blur-[120px] rounded-full" />

        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-400/20 blur-[120px] rounded-full" />

        <div className="absolute top-[40%] left-[40%] w-[400px] h-[400px] bg-pink-400/20 blur-[120px] rounded-full" />

      </div>

      {/* Main content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="text-center max-w-2xl"
      >

        {/* Big 404 */}
        <h1 className="text-[120px] md:text-[180px] font-black tracking-tight leading-none bg-gradient-to-r from-purple-500 via-blue-500 to-pink-500 bg-clip-text text-transparent">
          404
        </h1>

        {/* Title */}
        <h2 className="text-2xl md:text-4xl font-semibold text-black mb-4">
          Page Not Found
        </h2>

        {/* Subtitle */}
        <p className="text-gray-500 text-base md:text-lg mb-10">
          The page you’re looking for doesn’t exist.
          Let’s get you back to something amazing.
        </p>

        {/* CTA */}
        <Link to="/">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-4 rounded-full bg-black text-white font-medium text-lg
            hover:bg-gradient-to-r hover:from-purple-200 hover:via-blue-200 hover:to-pink-200
            hover:text-black border hover:border-zinc-400/40  transition-all duration-300 shadow-lg cursor-pointer"
          >
            Back to Home
          </motion.button>
        </Link>

      </motion.div>
    </div>
  );
};

export default NotFound;
