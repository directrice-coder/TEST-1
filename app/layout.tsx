import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "MyLMS - Plateforme d'apprentissage",
  description: "Plateforme LMS pour héberger et suivre vos cours",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body
        className="antialiased bg-gray-50"
        style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif' }}
      >
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <footer className="bg-gray-800 text-white mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="text-center">
              <p>&copy; 2025 MyLMS. Tous droits réservés.</p>
              <p className="text-gray-400 text-sm mt-2">
                Plateforme de gestion d&apos;apprentissage
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
