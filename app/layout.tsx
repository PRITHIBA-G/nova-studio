
import type { Metadata } from "next";
import "./globals.css";
import "../components/Navbar/Navbar.css";
import "../components/Footer/Footer.css";
import "../components/Hero/Hero.css";
import "../components/Services/Services.css";
import "../components/Portfolio/Portfolio.css";
import "../components/Contacts/Contacts.css";

export const metadata: Metadata = {
  title: "Nova Studio",
  description: "Creative Digital Agency",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
