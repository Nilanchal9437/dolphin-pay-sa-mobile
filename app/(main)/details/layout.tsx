import GoogleMapsProvider from "@/src/components/City/provider";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <GoogleMapsProvider />
      {children}
    </>
  );
}
