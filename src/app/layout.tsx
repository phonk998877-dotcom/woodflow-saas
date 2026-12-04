import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WoodFlow — Workshop management",
  description: "A calmer way to run your custom furniture workshop."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
