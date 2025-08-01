import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "AgroData",
  description: "Kosovo Agricultural Data",
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    images: ["/og-image.png"],
  },
  authors: [{ name: "Shpetim Haxhiu", url: "https://pito.dev" }],
  creator: "Shpetim Haxhiu",
  publisher: "Shpetim Haxhiu",
  metadataBase: new URL("https://agrodata.pito.dev"),
  alternates: {
    canonical: "https://agrodata.pito.dev",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
