"use client";

import { ButtonHTMLAttributes } from "react";
import { useState } from "react";
import { FiInfo } from "react-icons/fi";
import Input from "@/src/components/Input";
import Link from "next/link";
import Button from "@/src/components/Button";

export default function SimInfo() {
  const [simType, setSimType] = useState("existing");
  const [imsi, setImsi] = useState("");
  const [error, setError] = useState("");

  const handleContinue = (e?: React.FormEvent) => {
    e?.preventDefault();
    const value = imsi.trim();

    if (!value && simType === "existing") {
      setError("Please enter your IMSI number.");
      return;
    }

    // Optional: Validate exactly 15 digits
    if (!/^\d{15}$/.test(value) && simType === "existing") {
      setError("IMSI must be exactly 15 digits.");
      return;
    }

    const params = new URLSearchParams();
    params.set("simType", simType);
    if (simType === "existing") {
      params.set("imsi", value);
    }

    window.location.href = `/details?${params.toString()}`;
  };

  return (
    <div className="px-6 pb-6 md:pb-10 md:px-10">
      {/* Title */}
      <h1 className="text-lg md:text-xl font-bold mb-2 text-[#2F5D67]">
        How would you like to get started?
      </h1>

      {/* SIM Options */}
      <div className="mt-6 space-y-4">
        <SelectableCard
          selected={simType === "new"}
          onClick={() => setSimType("new")}
          title="Order a new SIM (will be provided by Agent)"
          description="Request a new SIM as part of this sign-up"
        />
        <SelectableCard
          selected={simType === "existing"}
          onClick={() => setSimType("existing")}
          title="I Already Have a Dolphin SA SIM"
          description="I received a SIM card from a Dolphin agent."
        />
      </div>

      <form onSubmit={handleContinue}>
        {simType === "existing" ? (
          <>
            <div className="mt-6">
              <Input
                label="IMSI Number *"
                placeholder="e.g. 655000000000000"
                value={imsi}
                onChange={(e) => {
                  setImsi(e.target.value);
                  if (error) setError("");
                }}
              />
              {error ? (
                <p className="mt-1 text-sm text-red-600">{error}</p>
              ) : (
                <p className="text-sm text-gray-400 mt-1">
                  Enter the 15-digit IMSI printed on your SIM packaging.
                </p>
              )}
            </div>
            <div className="mt-6 flex items-start gap-3 bg-yellow-50 border border-yellow-300 rounded-lg p-4 text-sm">
              <FiInfo
                className="text-yellow-600 mt-1 hidden sm:block"
                size={16}
              />
              <FiInfo
                className="text-yellow-600 mt-1 sm:hidden block"
                size={30}
              />
              <p>
                The IMSI is a unique identifier for your SIM. It is printed on
                the card or its packaging.
              </p>
            </div>
          </>
        ) : null}

        {/* Buttons */}
        <div className="flex flex-col lg:flex-row gap-4 mt-6">
          <Button type="submit" variant="filld">
            Continue →
          </Button>
        </div>
      </form>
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
