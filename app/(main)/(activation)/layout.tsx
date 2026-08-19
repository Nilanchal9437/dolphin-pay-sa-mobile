"use client";

import Container from "@/src/components/Container";
import Hero from "@/src/components/Hero";
import { Suspense } from "react";

export default function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="bg-gray-100">
      <Container className="flex flex-col gap-y-6">
        <Hero
          title="Dolphin Mobile"
          highlight="South Africa"
          description="Get connected with a local SIM and flexible starter bundles. Quick activation, nationwide coverage."
        />
        <div className="w-full bg-white rounded-2xl">
          <Suspense>{children}</Suspense>
        </div>
      </Container>
    </div>
  );
}
