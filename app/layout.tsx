import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Orange Food Expert | Frozen Food Hub – Jhang",
  description: "Quality, taste and freshness. Explore frozen food deals and order from Orange Food Expert, Jhang City.",
  keywords: ["Orange Food Expert","Frozen Food","Jhang","Nuggets","Samosa","Fries"],
};
export default function RootLayout({children}:{children:React.ReactNode}) {
 return <html lang="en"><body>{children}</body></html>;
}
