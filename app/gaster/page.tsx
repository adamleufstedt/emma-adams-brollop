"use client";

import { useEffect, useState } from "react";
type Bord = {
  id: number;
  namn: string;
};
type Gast = {
  id: number;
  namn: string;
  osa: string;
  specialkost: string;
  plusOne: boolean;
  bord: string;
  bordId: number | null;
};

export default function Gaster() {

  const [gaster, setGaster] = useState<Gast[]>([]);
  const [laddat, setLaddat] = useState(false);
  const [visarForm, setVisarForm] = useState(false);
  const [redigerarId, setRedigerarId] = useState<number | null>(null);
  const [namn, setNamn] = useState("");
  const [osa, setOsa] = useState("Väntar");
  const [specialkost, setSpecialkost] = useState("Ingen");
  const [plusOne, setPlusOne] = useState(false);
  const [bord, setBord] = useState("");
  const [allaBord, setAllaBord] = useState<Bord[]>([]);


  // Hämtar sparade gäster när sidan öppnas
  useEffect(() => {
  const sparat = localStorage.getItem("gaster");
const sparadeBord = localStorage.getItem("bord");

if (sparat) {

  const gastLista = JSON.parse(sparat);

  if (sparadeBord) {

    const bordLista = JSON.parse(sparadeBord);

    const uppdateradeGaster = gastLista.map((gast:any) => {

      if (gast.bordId === undefined) {

        const hittatBord = bordLista.find(
          (bord:any) => bord.namn === gast.bord
        );

        return {
          ...gast,
          bordId: hittatBord ? hittatBord.id : null,
        };

      }

      return gast;

    });

    setGaster(uppdateradeGaster);

    localStorage.setItem(
      "gaster",
      JSON.stringify(uppdateradeGaster)
    );

  } else {

    setGaster(gastLista);

  }

}

setLaddat(true);
}, []);


  // Sparar gäster varje gång listan ändras
  useEffect(() => {
  if (laddat) {
    localStorage.setItem("gaster", JSON.stringify(gaster));
  }
}, [gaster, laddat]);
useEffect(() => {
  const sparadeBord = localStorage.getItem("bord");

  if (sparadeBord) {
    const lista = JSON.parse(sparadeBord);

    setAllaBord(lista);
  }
}, []);


  function laggTillGast() {

  if (!namn.trim()) return;


  if (redigerarId !== null) {

    const valtBord = allaBord.find((b) => b.namn === bord);

setGaster((gamla) =>
  gamla.map((gast) =>
    gast.id === redigerarId
      ? {
          ...gast,
          namn,
          osa,
          specialkost,
          plusOne,
          bord,
          bordId: valtBord ? valtBord.id : null,
        }
      : gast
  )
);

  } else {

    const valtBord = allaBord.find((b) => b.namn === bord);

const nyGast: Gast = {
  id: Date.now(),
  namn,
  osa,
  specialkost,
  plusOne,
  bord,
  bordId: valtBord ? valtBord.id : null,
};

    setGaster((gamla) => [...gamla, nyGast]);

  }


  setNamn("");
  setOsa("Väntar");
  setSpecialkost("Ingen");
  setPlusOne(false);
  setBord("");
  setRedigerarId(null);
  setVisarForm(false);

}

  function taBort(id: number) {

    setGaster((gamla) =>
      gamla.filter((gast) => gast.id !== id)
    );

  }
  function redigeraGast(gast: Gast) {

  setRedigerarId(gast.id);

  setNamn(gast.namn);
  setOsa(gast.osa);
  setSpecialkost(gast.specialkost);
  setPlusOne(gast.plusOne);
  setBord(gast.bord);

  setVisarForm(true);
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


          <select
  className="mb-3 w-full rounded-xl border p-3 text-black"
  value={bord}
  onChange={(e) => setBord(e.target.value)}
>
  <option value="">
    Ej placerad
  </option>

  {allaBord.map((bord) => (
  <option key={bord.id} value={bord.namn}>
    {bord.namn}
  </option>
))}

</select>

          <button
            onClick={laggTillGast}
            className="rounded-xl bg-green-900 px-5 py-3 text-white"
          >
            {redigerarId !== null ? "Spara ändring" : "Spara gäst"}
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


            <div
  className={
    gast.osa === "Kommer"
      ? "text-green-700 font-semibold"
      : gast.osa === "Kan inte komma"
      ? "text-red-700 font-semibold"
      : "text-yellow-700 font-semibold"
  }
>
  {gast.osa === "Kommer" && "🟢"}
  {gast.osa === "Väntar" && "🟡"}
  {gast.osa === "Kan inte komma" && "🔴"}

  {" "}OSA: {gast.osa}
</div>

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
  onClick={() => redigeraGast(gast)}
  className="mt-4 mr-4 text-green-700"
>
  Redigera
</button>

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