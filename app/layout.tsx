import type { Metadata } from "next";
import { Quicksand } from "next/font/google";
import "./globals.css";

const quicksand = Quicksand({
  subsets: ["latin"],
  variable: "--font-quicksand",
});

export const metadata: Metadata = {
  title: "Lena's Cat Blog - Tales from the Litter Box",
  description: "Welcome to a world of whiskers, mischief, and unconditional love. Join Lena and her three cats on their daily adventures.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={quicksand.variable}>
      <body className="font-sans antialiased bg-cream-50 text-gray-800">
        {children}
      </body>
    </html>
  );
}
