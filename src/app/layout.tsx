'use client'

import "./globals.css";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import { usePathname } from "next/navigation";
import { I18nextProvider } from 'react-i18next';
import i18n from '../i18n';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname()
  const noLayoutRoutes = ["/login", "/register"];

  if (noLayoutRoutes.includes(pathname)) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    )
  }

  return (
    <html lang="en">
      <head>
        <title>AML-Trust Dashboard</title>
      </head>
      <body>
        <I18nextProvider i18n={i18n}>
            <div className="flex h-screen bg-gray-50">
              <Sidebar />
              <div className="flex flex-1 flex-col">
                <Header />
                <main className="flex-1 p-4 md:p-6">{children}</main>
              </div>
            </div>
        </I18nextProvider>
      </body>
    </html>
  );
}
