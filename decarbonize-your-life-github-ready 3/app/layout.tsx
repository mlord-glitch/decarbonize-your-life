import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Decarbonize Your Life | Marilyn Lord",
  description: "A hopeful, rigorous high school senior climate course taught by Marilyn Lord."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
