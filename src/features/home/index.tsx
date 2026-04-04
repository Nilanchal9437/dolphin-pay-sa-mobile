"use client";

import { useState } from "react";
import { FiInfo } from "react-icons/fi";
import Input from "@/src/components/Input";
import Link from "next/link";

export default function Home() {
  const [simType, setSimType] = useState("new");
  return (
    <div className="px-6 pb-6 md:pb-10 md:px-10">
      {/* Title */}
      <h1 className="text-2xl md:text-3xl font-bold mb-2">Activate Your SIM</h1>
      <p className="text-gray-500 mb-6">
        Tell us about your SIM card and enter the IMSI number to proceed.
      </p>

      {/* Form */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input label="First Name" placeholder="e.g. Sipho" />
        <Input label="Surname" placeholder="e.g. Diamini" />
      </div>

      {/* SIM Options */}
      <div className="mt-6 space-y-4">
        <SelectableCard
          selected={simType === "existing"}
          onClick={() => setSimType("existing")}
          title="I Already Have a Dolphin SA SIM"
          description="Activate a SIM you received from an agent"
        />

        <SelectableCard
          selected={simType === "new"}
          onClick={() => setSimType("new")}
          title="New SIM (Provided by Agent)"
          description="Request a new SIM as part of this sign-up"
        />
      </div>

      {/* IMSI */}
      <div className="mt-6">
        <Input label="IMSI Number" placeholder="e.g. 655000000000000" />
        <p className="text-sm text-gray-400 mt-1">
          Enter the 15-digit IMSI printed on your SIM packaging.
        </p>
      </div>

      {/* Info Box */}
      <div className="mt-6 flex items-start gap-3 bg-yellow-50 border border-yellow-300 rounded-lg p-4 text-sm">
        <FiInfo className="text-yellow-600 mt-1 hidden sm:block" size={16} />
        <FiInfo className="text-yellow-600 mt-1 sm:hidden block" size={30} />
        <p>
          The IMSI is a unique identifier for your SIM. It is printed on the
          card or its packaging.
        </p>
      </div>

      {/* Buttons */}
      <div className="flex flex-col lg:flex-row gap-4 mt-6">
        <button className="w-full md:w-auto border border-teal-600 text-teal-600 px-6 py-3 rounded-lg">
          Back
        </button>
        <Link href="/bundle">
          <button className="w-full md:w-auto bg-teal-700 text-white px-6 py-3 rounded-lg">
            Continue →
          </button>
        </Link>
      </div>
    </div>
  );
}

type SelectableCardProps = {
  selected: boolean;
  onClick: () => void;
  title: string;
  description: string;
};

function SelectableCard({
  selected,
  onClick,
  title,
  description,
}: SelectableCardProps) {
  return (
    <div
      onClick={onClick}
      className={`cursor-pointer border rounded-xl p-4 flex items-start gap-3 ${
        selected ? "border-teal-700 bg-teal-50" : "border-gray-300 bg-white"
      }`}
    >
      <div
        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
          selected ? "border-teal-700" : "border-gray-400"
        }`}
      >
        {selected && <div className="w-2.5 h-2.5 bg-teal-700 rounded-full" />}
      </div>

      <div>
        <p className="font-semibold">{title}</p>
        <p className="text-sm text-gray-500">{description}</p>
      </div>
    </div>
  );
}
