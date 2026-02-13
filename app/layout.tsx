import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Google Maps Data Scraper",
    description: "Professional tool to extract business and institutional data from Google Maps.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className="antialiased bg-white min-h-screen">
                {children}
            </body>
        </html>
    );
}
