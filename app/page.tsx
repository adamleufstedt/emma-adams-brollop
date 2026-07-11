"use client";

import { useEffect, useState } from "react";

export default function Home() {

  const [antalGaster, setAntalGaster] = useState(0  );

useEffect(() => {
  const sparade = localStorage.getItem("gaster");

  if (sparade) {
    const lista = JSON.parse(sparade);
    setAntalGaster(lista.length);
  }
}, []);
  return (
    <main className="min-h-screen bg-green-950 p-6">
      <div className="mx-auto max-w-5xl">

        <header className="rounded-3xl bg-stone-50 p-8 shadow">
          <h1 className="text-4xl font-serif text-green-900">
            Emma & Adams Bröllop 💍
          </h1>

          <p className="mt-3 text-green-700">
            Här planerar vi vår stora dag 🌿
          </p>
        </header>

        <section className="mt-6 grid gap-6 md:grid-cols-3">

          <div className="rounded-3xl bg-white p-6 shadow">
            <h2 className="text-xl font-semibold text-green-900">
              👥 Gäster
            </h2>
            <p className="mt-2 text-3xl text-gray-900">
              {antalGaster}
            </p>
            <p className="text-gray-500">
              Inbjudna
            </p>
          </div>

          <div className="rounded-3xl bg-white p-6 shadow">
            <h2 className="text-xl font-semibold text-green-900">
              💰 Budget
            </h2>
            <p className="mt-2 text-3xl text-gray-900">
              0 kr
            </p>
            <p className="text-gray-500">
              Spenderat
            </p>
          </div>

          <div className="rounded-3xl bg-white p-6 shadow">
            <h2 className="text-xl font-semibold text-green-900">
              ✅ Att göra
            </h2>
            <p className="mt-2 text-3xl text-gray-900">
              0
            </p>
            <p className="text-gray-500">
              Uppgifter kvar
            </p>
          </div>

        </section>

        <section className="mt-6 rounded-3xl bg-white p-8 shadow">
          <h2 className="text-2xl font-serif text-green-900">
            Välkommen till planeringen 🌿
          </h2>

          <p className="mt-3 text-gray-600">
            Här kommer vi samla gäster, budget,
            schema, bordsplacering och allt annat
            inför bröllopet.
          </p>
        </section>

      </div>
    </main>
  );
}