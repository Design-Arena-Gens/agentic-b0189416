import "./globals.css";
import { ReactNode } from "react";

export const metadata = {
  title: "مرحبا",
  description: "مرحبا بكم في موقع الترحيب البسيط."
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
