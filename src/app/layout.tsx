import { GeistSans } from "geist/font/sans"
import type { Metadata } from "next"
import { ThemeProvider } from "next-themes"
import "./globals.css"

export const metadata: Metadata = {
  title: "Overview",
  description: "Dashboard pages to summarize data.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        // The background is marked important because Next's built-in 404 page
        // styles `body` outside a cascade layer, which beats Tailwind CSS v4
        // utilities.
        className={`${GeistSans.className} min-h-full bg-white! antialiased dark:bg-gray-950!`}
      >
        <ThemeProvider
          defaultTheme="system"
          disableTransitionOnChange
          attribute="class"
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
