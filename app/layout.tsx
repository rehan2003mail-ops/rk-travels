import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "The RK Travels | Explore India",
  description:
    "Book Char Dham Yatra, Kashmir, Leh Ladakh, Himachal, Goa and more with The RK Travels.",
  keywords: [
    "The RK Travels",
    "Char Dham Yatra",
    "India Tour Packages",
    "Travel Agency",
    "Kashmir Tour",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.className} bg-black text-white`}>
        {children}
      </body>
    </html>
  );
}