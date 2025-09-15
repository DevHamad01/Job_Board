import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Inter, Playfair_Display } from "next/font/google"
import "./globals.css"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/toaster"
import { UserProvider } from "@/contexts/user-context"
import { JobsProvider } from "@/contexts/jobs-context"
import { PreferencesProvider } from "@/contexts/preferences-context"
import { ErrorBoundary } from "@/components/error-boundary"

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-playfair",
})

export const metadata: Metadata = {
  title: "JobBoard - Find Your Dream Job",
  description:
    "Connect with top companies and discover amazing career opportunities. Your next job is just a click away.",
  keywords: "jobs, careers, employment, hiring, job search, companies",
  authors: [{ name: "JobBoard Team" }],
  creator: "JobBoard",
  publisher: "JobBoard",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://jobboard.com",
    title: "JobBoard - Find Your Dream Job",
    description: "Connect with top companies and discover amazing career opportunities.",
    siteName: "JobBoard",
  },
  twitter: {
    card: "summary_large_image",
    title: "JobBoard - Find Your Dream Job",
    description: "Connect with top companies and discover amazing career opportunities.",
    creator: "@jobboard",
  },
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} antialiased`}>
      <head />
      <body className="min-h-screen bg-background font-sans antialiased">
        <ErrorBoundary>
          <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
            <UserProvider>
              <JobsProvider>
                <PreferencesProvider>
                  <div className="relative flex min-h-screen flex-col">
                    <Header />
                    <main className="flex-1">{children}</main>
                    <Footer />
                  </div>
                  <Toaster />
                </PreferencesProvider>
              </JobsProvider>
            </UserProvider>
          </ThemeProvider>
        </ErrorBoundary>
      </body>
    </html>
  )
}