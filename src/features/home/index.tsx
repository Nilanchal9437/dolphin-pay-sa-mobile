"use client";

import { useState } from "react";
import { FaUser, FaBars } from "react-icons/fa";
import { FiInfo } from "react-icons/fi";
import Link from "next/link";
import Button from "@/src/components/Button";

export default function YourDetailsForm() {
  const [idType, setIdType] = useState<"sa" | "non-sa">("sa");

  return (
    <div className="px-6 pb-6 md:pb-10 md:px-10">
      {/* Heading */}
      <h2 className="font-bold text-[24px] md:text-[34px] leading-[120%] tracking-normal">
        Your Details
      </h2>
      <p className="font-normal text-[12px] md:text-[14px] leading-[100%] tracking-normal text-[#2C6176] mb-6 mt-2">
        We need a few details to set up your account and verify your identity.
      </p>

      {/* Name Fields */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="font-bold text-[14px] leading-[150%] tracking-normal">
            First Name *
          </label>
          <input
            type="text"
            placeholder="e.g. Sipho"
            className="mt-1 w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2C6176]"
          />
        </div>

        <div>
          <label className="font-bold text-[14px] leading-[150%] tracking-normal">
            Surname *
          </label>
          <input
            type="text"
            placeholder="e.g. Dlamini"
            className="mt-1 w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2C6176]"
          />
        </div>
      </div>

      {/* ID Type */}
      <div className="mb-4">
        <label className="font-bold text-[14px] leading-[150%] tracking-normal">
          ID Type *
        </label>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-2">
          {/* SA Citizen */}
          <button
            onClick={() => setIdType("sa")}
            className={`flex items-center justify-center gap-2 p-3 rounded-lg border ${
              idType === "sa"
                ? "bg-[#2C6176] text-white border-[#2C6176]"
                : "bg-white text-gray-600"
            }`}
          >
            <FaUser />
            South African Citizen
          </button>

          {/* Non SA */}
          <button
            onClick={() => setIdType("non-sa")}
            className={`flex items-center justify-center gap-2 p-3 rounded-lg border ${
              idType === "non-sa"
                ? "bg-[#2C6176] text-white border-[#2C6176]"
                : "bg-white text-gray-600"
            }`}
          >
            <FaBars />
            Non-South African
          </button>
        </div>
      </div>

      {/* Passport */}
      <div className="mb-2">
        <label className="font-bold text-[14px] leading-[150%] tracking-normal">
          Passport Number *
        </label>
        <input
          type="text"
          placeholder="Passport number"
          className="mt-1 w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2C6176]"
        />
        <p className="text-xs text-gray-400 mt-1">
          As printed on your passport.
        </p>
      </div>

      {/* Info Box */}
      <div className="mt-4 p-4 rounded-lg border border-yellow-300 bg-yellow-50 text-sm text-gray-700 flex items-start gap-2">
        <FiInfo className="text-yellow-600 mt-1 hidden sm:block" size={16} />
        <FiInfo className="text-yellow-600 mt-1 sm:hidden block" size={30} />
        <p>
          Identity verification is required under South African RICA regulations
          for SIM registration.
        </p>
      </div>

      {/* Button */}
      <div className="mt-6">
        <Link href="/sim-info">
          <Button variant="filld">Continue →</Button>
        </Link>
      </div>
    </div>
  );
}
