"use client";

import { Suspense } from "react";
import Container from "@/src/components/Container";
import Stepper from "@/src/components/Stepper";
import { usePathname } from "next/navigation";
import Hero from "@/src/components/Hero";

export default function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const steps = [
    { label: "SIM Info" },
    { label: "Your Details" },
    { label: "Bundle" },
    { label: "Completed" },
  ];
  const pathname = usePathname();
  return (
    <div className="bg-gray-100">
      <Container className="flex flex-col gap-y-6">
        <Hero
          title="Dolphin Mobile"
          highlight="South Africa"
          description="Get connected with a local SIM and flexible starter bundles. Quick activation, nationwide coverage."
        />
        <div className="w-full bg-white rounded-2xl">
          <Stepper
            steps={steps}
            currentStep={
              pathname === "/"
                ? 0
                : pathname === "/activate-sim/details"
                  ? 1
                  : pathname === "/activate-sim/bundle"
                    ? 2
                    : pathname === "/activate-sim/completed"
                      ? 3
                      : 0
            }
          />
          <Suspense>{children}</Suspense>
        </div>
      </Container>
    </div>
  );
}
