import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Emma & Adams Bröllop",
  description: "Bröllopsplanerare",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html
      lang="sv"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >

      <body className="min-h-screen bg-green-950">

        <div className="flex min-h-screen flex-col md:flex-row">


          <aside className="w-full bg-green-900 p-6 text-white md:w-64">


            <h1 className="mb-8 text-2xl font-serif">
              💍 Emma & Adams
              <br />
              Bröllop
            </h1>


            <nav className="flex flex-wrap gap-2 md:block md:space-y-3">


              <Link
                href="/"
                className="block rounded-xl p-3 hover:bg-green-800"
              >
                🏠 Dashboard
              </Link>


              <Link
                href="/gaster"
                className="block rounded-xl p-3 hover:bg-green-800"
              >
                👥 Gäster
              </Link>


              <Link
                href="/budget"
                className="block rounded-xl p-3 hover:bg-green-800"
              >
                💰 Budget
              </Link>


              <Link
                href="/todo"
                className="block rounded-xl p-3 hover:bg-green-800"
              >
                ✅ Att göra
              </Link>


              <Link
                href="/bord"
                className="block rounded-xl p-3 hover:bg-green-800"
              >
                🪑 Bordsplacering
              </Link>
              <Link
  href="/schema"
  className="block rounded-xl p-3 hover:bg-green-800"
>
  🗓️ Schema
</Link>


              


            </nav>


          </aside>



          <main className="flex-1 p-4 md:p-8">

            {children}

          </main>


        </div>


      </body>

    </html>
  );
}