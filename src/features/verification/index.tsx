"use client";

import { useSearchParams } from "next/navigation";
import { FaCheck } from "react-icons/fa";
import { FiClock } from "react-icons/fi";
import updateSimcardStockLot from "@/src/features/verification/apis/updateStockLot";
import { useEffect } from "react";
import cn from "classnames";

export default function Verification({ route }: { route: string }) {
  const search = useSearchParams();
  const mainparams = new URLSearchParams(search);

  const update = async () => {
    await updateSimcardStockLot({
      stock_lot_id: mainparams.get("stock_lot_id"),
      simcardNumber: mainparams.get("msisdn"),
    });
  };

  useEffect(() => {
    if (route === "activate-sim") {
      update();
    }
  }, []);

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
        {route === "activate-sim"
          ? "Sim Activation in Progress"
          : "Documents Received"}
      </h2>

      {/* Description */}
      <p className={cn("text-gray-600 text-sm max-w-xl mx-auto leading-relaxed", {
        "mb-2": route === "activate-sim",
        "mb-6": route !== "activate-sim"
      })}>
        {route === "activate-sim"
          ? "We will activate your SIM within 20 minutes."
          : "Your verification documents have been submitted successfully. We will review them and notify you by email once your SIM is activated."}
      </p>

      {route === "activate-sim" ? (
        <p className="text-gray-600 text-sm max-w-xl mx-auto leading-relaxed mb-6">
          Your phone number:- <span className="font-bold" >{mainparams.get("msisdn")}</span>
        </p>
      ) : null}

      {/* Status Box */}
      <div className="inline-flex items-center gap-3 bg-[#fff7ed] border border-orange-400 text-gray-700 px-5 py-3 rounded-lg">
        <FiClock className="text-orange-500 text-lg" />
        <span className="text-sm">
          {route === "activate-sim"
            ? "Simcard activation in progress – usually takes 15–20 minutes"
            : "Verification in Progress – usually 24–48 hours"}
        </span>
      </div>
    </div>
  );
}
