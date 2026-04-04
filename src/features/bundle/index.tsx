"use client";

import Link from "next/link";
import Container from "@/src/components/Container";
import { useState } from "react";
import { FaCheck } from "react-icons/fa";

const plans = [
  {
    id: "lite",
    name: "Starter Lite",
    price: 99,
    features: [
      "1GB Data",
      "30 min Voice",
      "30-day validity",
      "Free incoming calls",
    ],
  },
  {
    id: "plus",
    name: "Starter Plus",
    price: 140,
    popular: true,
    features: [
      "3GB Data",
      "60 min Voice",
      "30-day validity",
      "Free incoming calls",
    ],
  },
  {
    id: "max",
    name: "Starter Max",
    price: 245,
    features: [
      "8GB Data",
      "Unlimited Voice",
      "30-day validity",
      "Free incoming calls",
    ],
  },
];

function Bundle() {
  const [selected, setSelected] = useState("lite");

  return (
    <div className="px-2 pb-2 md:pb-10 md:px-10">
      <Container className="mt-6">
        {/* Header */}

        <h1 className="font-exo font-bold text-[24px] leading-[120%] lg:text-[34px] tracking-normal">
          Select Your Starter Bundle
        </h1> 
        <p className="mt-2 font-exo font-normal lg:text-[14px] text-[12px] leading-[100%] tracking-normal text-[#2C6176]">
          Choose the plan that suits your needs. All bundles include local calls
          and data.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-10">
          {plans.map((plan) => {
            const isSelected = selected === plan.id;

            return (
              <div
                key={plan.id}
                onClick={() => {
                  setSelected(plan.id);
                }}
                className={`relative border rounded-xl p-5 cursor-pointer transition 
                        ${
                          isSelected
                            ? "border-[#f59e0b] bg-[#fff7ed]"
                            : "border-[#e5e7eb] bg-white"
                        }`}
              >
                {plan.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#f59e0b] text-white text-xs px-3 py-1 rounded-full">
                    MOST POPULAR
                  </span>
                )}

                <div className="flex justify-between items-center mb-3">
                  <h3 className="text-lg font-semibold">{plan.name}</h3>

                  <div
                    className={`w-5 h-5 rounded-full border flex items-center justify-center 
                            ${
                              isSelected
                                ? "bg-[#f59e0b] border-[#f59e0b]"
                                : "border-[#d1d5db]"
                            }`}
                  >
                    {isSelected && <FaCheck className="w-3 h-3 text-white" />}
                  </div>
                </div>

                {selected === plan.id ? (
                  plan.price ? (
                    <p className="font-exo font-bold text-[20px] leading-[120%] tracking-[0%] text-[#2C6176] mb-3">
                      {`R${plan.price}/mo`}
                    </p>
                  ) : (
                    <p className="text-[#111827] font-medium mb-3">
                      Select to see pricing
                    </p>
                  )
                ) : (
                  <p className="text-[#111827] font-medium mb-3">
                    Select to see pricing
                  </p>
                )}

                <hr className="mb-3" />

                <ul className="space-y-2 text-sm text-[#374151]">
                  {plan.features.map((f, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="w-4 h-4 bg-[#f59e0b] rounded-full flex items-center justify-center text-white text-[10px]">
                        ✓
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
        {/* Divider */}
        <div className="my-6 border-t border-gray-200" />

        <div className="flex flex-col lg:flex-row gap-4 mt-6">
          <button className="w-full md:w-auto border border-[#2F5D67] text-[#2F5D67] px-6 py-3 rounded-lg">
            Back
          </button>
          <Link href="/#">
            <button
              className="
            bg-[#2F5D67] hover:bg-[#254c54]
            text-white px-6 py-3 rounded-lg font-medium transition
            w-full lg:w-auto
          "
            >
              Continue →
            </button>
          </Link>
        </div>
      </Container>
    </div>
  );
}

export default Bundle;
