import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AIBO — Your AI Pet on Mantle",
  description: "Raise, train, and battle your AI companion. Earn rewards on Mantle blockchain.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link
          href="https://api.fontshare.com/v2/css?f[]=cabinet-grotesk@800,700,500&f[]=satoshi@700,500,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body style={{ fontFamily: "'Satoshi', sans-serif", margin: 0, padding: 0, overflowX: "hidden", backgroundColor: "#ffffff" }}>
        {children}
      </body>
    </html>
  );
}
