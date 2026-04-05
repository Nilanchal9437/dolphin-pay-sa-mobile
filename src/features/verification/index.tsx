"use client";

import { FaCheck } from "react-icons/fa";
import { FiClock } from "react-icons/fi";

export default function Verification() {
  return (
    <div className="py-12 px-6 text-center">
      {/* Success Icon */}
      <div className="flex justify-center mb-6">
        <div className="w-20 h-20 flex items-center justify-center rounded-full bg-green-600">
          <FaCheck className="text-white text-3xl" />
        </div>
      </div>

      {/* Title */}
      <h2 className="text-2xl font-bold text-gray-800 mb-3">
        Documents Received
      </h2>

      {/* Description */}
      <p className="text-gray-600 text-sm max-w-xl mx-auto leading-relaxed mb-6">
        Your verification documents have been submitted successfully. We will
        review them and notify you by email once your SIM is activated.
      </p>

      {/* Status Box */}
      <div className="inline-flex items-center gap-3 bg-[#fff7ed] border border-orange-400 text-gray-700 px-5 py-3 rounded-lg">
        <FiClock className="text-orange-500 text-lg" />
        <span className="text-sm">
          Verification in Progress – usually 24–48 hours
        </span>
      </div>
    </div>
  );
}
