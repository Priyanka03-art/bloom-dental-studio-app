import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Bloom Dental Studio",
  description: "Luxury Dental Care in Mulund",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={poppins.className}>

        <div className="flex">

          {/* App Sidebar */}
          <Sidebar />

          {/* Main Content */}
          <main className="ml-72 w-full min-h-screen">
            {children}
          </main>

        </div>

      </body>
    </html>
  );
}