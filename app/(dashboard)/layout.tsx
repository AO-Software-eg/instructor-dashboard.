import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";
import ThemeProvider from "../../components/ThemeProvider";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import { ReactQueryProvider } from "../../lib/query-client";

export const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "لوحة المدرب",
  description: "لوحة تحكم المعلمين والمدققين",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} h-full antialiased`}>
      <body className="min-h-full flex bg-base text-base">
        <ThemeProvider>
          <ReactQueryProvider>
            <div className="flex flex-col xl:flex-row w-full">
              <div className="flex-1 min-h-screen">
                <Navbar />
                <main className="p-4 sm:p-6">{children}</main>
              </div>
              <Sidebar />
            </div>
          </ReactQueryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
