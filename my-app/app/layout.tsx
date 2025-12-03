import type { Metadata } from "next";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll"; // Import this

export const metadata: Metadata = {
  title: "Automatix",
  description: "AI Agency Template",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-black text-white">
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}