import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fastclick | خدمات الرصيد",
  description: "منصة قيد الإنشاء لشحن الهاتف والخدمات الرقمية.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl">
      <body style={{ margin: 0, fontFamily: "Arial, sans-serif", background: "#f6f7fb", color: "#202338" }}>
        {children}
      </body>
    </html>
  );
}
