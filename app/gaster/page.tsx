"use client";

import { useEffect, useState } from "react";

type Gast = {
  id: number;
  namn: string;
  osa: string;
  specialkost: string;
  plusOne: boolean;
  bord: string;
};

export default function Gaster() {

  const [gaster, setGaster] = useState<Gast[]>([]);
  const [laddat, setLaddat] = useState(false);
  const [visarForm, setVisarForm] = useState(false);

  const [namn, setNamn] = useState("");
  const [osa, setOsa] = useState("Väntar");
  const [specialkost, setSpecialkost] = useState("Ingen");
  const [plusOne, setPlusOne] = useState(false);
  const [bord, setBord] = useState("");


  // Hämtar sparade gäster när sidan öppnas
  useEffect(() => {
  const sparat = localStorage.getItem("gaster");

  if (sparat) {
    setGaster(JSON.parse(sparat));
  }

  setLaddat(true);
}, []);


  // Sparar gäster varje gång listan ändras
  useEffect(() => {
  if (laddat) {
    localStorage.setItem("gaster", JSON.stringify(gaster));
  }
}, [gaster, laddat]);


  function laggTillGast() {

    if (!namn.trim()) return;

    const nyGast: Gast = {
      id: Date.now(),
      namn,
      osa,
      specialkost,
      plusOne,
      bord,
    };

    setGaster((gamla) => [...gamla, nyGast]);

    setNamn("");
    setOsa("Väntar");
    setSpecialkost("Ingen");
    setPlusOne(false);
    setBord("");
    setVisarForm(false);
  }


  function taBort(id: number) {

    setGaster((gamla) =>
      gamla.filter((gast) => gast.id !== id)
    );

  }


  return (
    <div>

      <div className="mb-8 flex items-center justify-between">

        <h1 className="text-4xl font-serif text-white">
          👥 Gästlista
        </h1>

        <button
          onClick={() => setVisarForm(true)}
          className="rounded-xl bg-green-700 px-5 py-3 text-white"
        >
          + Lägg till gäst
        </button>

      </div>


      {visarForm && (

        <div className="mb-8 rounded-3xl bg-stone-50 p-6">

          <input
            className="mb-3 w-full rounded-xl border p-3 text-black"
            placeholder="Namn"
            value={namn}
            onChange={(e) => setNamn(e.target.value)}
          />


          <select
            className="mb-3 w-full rounded-xl border p-3 text-black"
            value={osa}
            onChange={(e) => setOsa(e.target.value)}
          >
            <option>Väntar</option>
            <option>Kommer</option>
            <option>Kan inte komma</option>
          </select>


          <input
            className="mb-3 w-full rounded-xl border p-3 text-black"
            placeholder="Specialkost"
            value={specialkost}
            onChange={(e) => setSpecialkost(e.target.value)}
          />


          <label className="mb-3 flex gap-2 text-black">
            <input
              type="checkbox"
              checked={plusOne}
              onChange={(e) => setPlusOne(e.target.checked)}
            />
            Plus one
          </label>


          <input
            className="mb-3 w-full rounded-xl border p-3 text-black"
            placeholder="Bord"
            value={bord}
            onChange={(e) => setBord(e.target.value)}
          />


          <button
            onClick={laggTillGast}
            className="rounded-xl bg-green-900 px-5 py-3 text-white"
          >
            Spara gäst
          </button>

        </div>

      )}



      <div className="grid gap-5 md:grid-cols-2">

        {gaster.map((gast) => (

          <div
            key={gast.id}
            className="rounded-3xl bg-stone-50 p-6"
          >

            <h2 className="text-2xl font-semibold text-black">
              {gast.namn}
            </h2>


            <p className="text-gray-700">
              ✅ OSA: {gast.osa}
            </p>

            <p className="text-gray-700">
              🍽️ Kost: {gast.specialkost}
            </p>

            <p className="text-gray-700">
              ➕ Plus one: {gast.plusOne ? "Ja" : "Nej"}
            </p>

            <p className="text-gray-700">
              🪑 Bord: {gast.bord || "Ej placerad"}
            </p>


            <button
              onClick={() => taBort(gast.id)}
              className="mt-4 text-red-600"
            >
              Ta bort
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}