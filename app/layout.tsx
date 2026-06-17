import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Open Visa — Візові послуги",
  description:
    "Команда візових спеціалістів. 4800+ відкритих віз, 95% схвалень. Канада, США, Велика Британія, Польща та інші країни.",
  keywords: "віза, візові послуги, оформлення візи, Канада, США, Велика Британія",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uk">
      <body>{children}</body>
    </html>
  );
}
