import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { Toaster } from "sonner";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CustomCursor from "@/components/ui/CustomCursor";
import ScrollProgress from "@/components/ui/ScrollProgress";
import LoadingScreen from "@/components/ui/LoadingScreen";

export const metadata: Metadata = {
  metadataBase: new URL("https://shivamkumar.in"),
  title: {
    default: "Shivam Kumar — ECE & Data Science Engineering Student",
    template: "%s | Shivam Kumar",
  },
  description:
    "B.Tech ECE @ IIIT Surat | BS Data Science @ IIT Madras. Building at the intersection of electronics, AI, software, and data science.",
  keywords: [
    "Shivam Kumar",
    "IIIT Surat",
    "IIT Madras",
    "ECE",
    "Data Science",
    "Portfolio",
    "Machine Learning",
    "Embedded Systems",
  ],
  authors: [{ name: "Shivam Kumar", url: "https://shivamkumar.in" }],
  creator: "Shivam Kumar",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://shivamkumar.in",
    title: "Shivam Kumar — ECE & Data Science Engineering Student",
    description: "B.Tech ECE @ IIIT Surat | BS Data Science @ IIT Madras.",
    siteName: "Shivam Kumar Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shivam Kumar — ECE & Data Science Engineering Student",
    description: "B.Tech ECE @ IIIT Surat | BS Data Science @ IIT Madras.",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.ico",
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Sora:wght@100;200;300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sora antialiased">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <LoadingScreen />
          <CustomCursor />
          <ScrollProgress />
          <Navbar />
          <main>{children}</main>
          <Footer />
          <Toaster
            position="bottom-right"
            toastOptions={{
              style: {
                background: "hsl(220 20% 7%)",
                border: "1px solid hsl(220 15% 14%)",
                color: "hsl(210 40% 98%)",
              },
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
