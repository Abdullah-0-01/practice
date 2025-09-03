import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import { ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"
import "./globals.css"

export const metadata: Metadata = {
  title: "Roll n Roll - Delicious Food Delivered Fast",
  description:
    "Experience the ultimate fast food journey with mouth-watering rolls, burgers, and refreshing drinks. Order now via WhatsApp for fast delivery!",
  generator: "v0.app",
  keywords: "fast food, rolls, burgers, delivery, WhatsApp ordering, mobile food app, quick delivery, Roll n Roll",
  authors: [{ name: "Roll n Roll Restaurant" }],
  viewport: "width=device-width, initial-scale=1, maximum-scale=5, user-scalable=yes",
  themeColor: "#8b1538", // Updated theme color to maroon
  colorScheme: "light dark",
  robots: "index, follow",
  openGraph: {
    title: "Roll n Roll - Delicious Food Delivered Fast",
    description: "Order delicious fast food via WhatsApp. Fresh ingredients, fast delivery, amazing taste!",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Roll n Roll - Delicious Food Delivered Fast",
    description: "Order delicious fast food via WhatsApp. Fresh ingredients, fast delivery, amazing taste!",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Roll n Roll",
  },
  formatDetection: {
    telephone: true,
    email: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`} suppressHydrationWarning={true}>
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
        />
      </body>
    </html>
  )
}
