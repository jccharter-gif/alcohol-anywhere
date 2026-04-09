import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Alcohol Anywhere — Event Liquor Licences, Victoria",
  description:
    "Exclusive liquor licences, professional bar setups, and experienced staff for Melbourne events since 1999.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-dark text-cream">
        {children}
      </body>
    </html>
  );
}
