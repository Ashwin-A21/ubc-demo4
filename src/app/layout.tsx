import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "UBC Builder | Architectural Symphony",
  description: "Crafting timeless architectural legacies across Mangalore since 2014.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="antialiased">
      <body className="bg-white text-black font-sans">
        {children}
      </body>
    </html>
  );
}
