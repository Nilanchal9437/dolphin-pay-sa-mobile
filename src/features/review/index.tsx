"use client";

import Link from "next/link";
import Button from "@/src/components/Button";
import { GoPencil } from "react-icons/go";
import { LuUser } from "react-icons/lu";
import { AiOutlineThunderbolt } from "react-icons/ai";
import { CiMobile2 } from "react-icons/ci";
import { BsCurrencyDollar } from "react-icons/bs";

type CardProps = {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
  link: string;
};

const InfoCard = ({ icon, title, children, link }: CardProps) => {
  return (
    <div className="border rounded-xl bg-white overflow-hidden border-[#DCDCDC]">
      {/* Header */}
      <div className="flex justify-between items-center p-4 bg-gray-100 border-b border-[#DCDCDC]">
        <div className="flex items-center gap-3">
          <div className="bg-[#E6EEF1] text-[#2C6176] p-2 rounded-lg">
            {icon}
          </div>
          <h3 className="font-bold text-[14px] leading-[150%]">{title}</h3>
        </div>

        <Link href={link} className="hidden md:flex">
          <button className="flex items-center gap-1 text-[#2C6176] border border-[#DCDCDC] px-3 py-1 rounded-md bg-white font-normal text-[14px] leading-[100%] tracking-normal">
            <GoPencil size={12} />
            Edit
          </button>
        </Link>
        <Link href={link} className="flex md:hidden">
          <button className="flex items-center gap-1 text-[#2C6176] border border-[#DCDCDC]  p-1 rounded-md bg-white font-normal text-[14px] leading-[100%] tracking-normal">
            <GoPencil size={12} />
          </button>
        </Link>
      </div>

      {/* Content */}
      <div className="p-4 text-sm">{children}</div>
    </div>
  );
};

export default function Review() {
  return (
    <div className="px-2 pb-2 md:pb-10 md:px-10">
      {/* Heading */}
      <h1 className="font-exo font-bold text-[24px] leading-[120%] lg:text-[34px] tracking-normal">
        Review & Payment
      </h1>
      <p className="mt-2 font-exo font-normal lg:text-[14px] text-[12px] leading-[100%] tracking-normal text-[#2C6176] mb-6">
        Please confirm your details before proceeding to payment.
      </p>

      {/* Cards */}
      <div className="space-y-4">
        {/* Personal Details */}
        <InfoCard
          icon={<LuUser strokeWidth={2} size={20} />}
          title="Personal Details"
          link="/"
        >
          <div className="flex justify-between py-2 border-b border-[#DCDCDC]">
            <span className="text-[#2C6176]">Full Name</span>
            <span className="font-bold text-[14px] leading-[100%] tracking-normal text-right">
              Jonas Smith
            </span>
          </div>
          <div className="flex justify-between py-2">
            <span className="text-[#2C6176]">ID / Passport</span>
            <span className="font-bold text-[14px] leading-[100%] tracking-normal text-right">
              13445551
            </span>
          </div>
        </InfoCard>

        {/* SIM Details */}
        <InfoCard
          icon={<CiMobile2 strokeWidth={1} size={20} />}
          title="SIM Details"
          link="/sim-info"
        >
          <div className="flex justify-between py-2 border-b border-[#DCDCDC]">
            <span className="text-[#2C6176]">SIM Type</span>
            <span className="font-bold text-[14px] leading-[100%] tracking-normal text-right">
              Existing Dolphin SA SIM
            </span>
          </div>
          <div className="flex justify-between py-2">
            <span className="text-[#2C6176]">IMSI Number</span>
            <span className="font-bold text-[14px] leading-[100%] tracking-normal text-right">
              650000000000
            </span>
          </div>
        </InfoCard>

        {/* Bundle */}
        <InfoCard
          icon={<AiOutlineThunderbolt strokeWidth={1} size={20} />}
          title="Selected Bundle"
          link="/bundle"
        >
          <div className="flex justify-between py-2 border-b border-[#DCDCDC]">
            <span className="text-[#2C6176]">Bundle</span>
            <span className="font-bold text-[14px] leading-[100%] tracking-normal text-right">
              Starter Lite
            </span>
          </div>
          <div className="flex justify-between py-2">
            <span className="text-[#2C6176]">Includes</span>
            <span className="font-bold text-[14px] leading-[100%] tracking-normal text-right">
              1GB Data · 30 min Voice · 30 days
            </span>
          </div>
        </InfoCard>
      </div>

      {/* Total */}
      <div className="mt-6 bg-[#E6EEF1] rounded-xl p-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="bg-white p-2 rounded-lg text-[#2C6176]">
            <BsCurrencyDollar size={20} />
          </div>
          <div>
            <p className="font-bold text-[14px] md:text-[16px] leading-[150%] tracking-normal">
              Total Due Today
            </p>
            <p className="font-normal text-[12px] leading-[100%] tracking-normal text-[#6B7280]">
              First month · ZAR pricing · Shopify secure checkout
            </p>
          </div>
        </div>

        <div className="font-bold text-[18px] md:text-[20px] leading-[120%] text-[#2C6176]">
          R29
        </div>
      </div>

      {/* Buttons */}
      <div className="flex flex-col lg:flex-row gap-4 mt-6">
        <Link href="/bundle">
          <Button variant="outline">Back</Button>
        </Link>
        <Link href="/document">
          <Button variant="filld">Review & Pay →</Button>
        </Link>
      </div>
    </div>
  );
}
