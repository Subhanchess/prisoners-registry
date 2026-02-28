import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Azerbaijani Political Prisoners Registry",
  description:
    "A documentation platform tracking cases of Azerbaijani political prisoners — journalists, activists, lawyers, and others imprisoned for peacefully exercising their rights.",
  keywords: [
    "Azerbaijan",
    "political prisoners",
    "human rights",
    "press freedom",
    "Azerbaijani journalists",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen flex flex-col bg-slate-50">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
