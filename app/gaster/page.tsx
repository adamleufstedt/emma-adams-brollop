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
  const [visarForm, setVisarForm] = useState(false);

  const [namn, setNamn] = useState("");
  const [osa, setOsa] = useState("Väntar");
  const [specialkost, setSpecialkost] = useState("Ingen");
  const [plusOne, setPlusOne] = useState(false);
  const [bord, setBord] = useState("");


  useEffect(() => {
    const sparat = localStorage.getItem("gaster");

    if (sparat) {
      setGaster(JSON.parse(sparat));
    }
  }, []);


  useEffect(() => {
    localStorage.setItem("gaster", JSON.stringify(gaster));
  }, [gaster]);


  function laggTillGast() {

    if (!namn.trim()) return;


    const nyGast: Gast = {
      id: Date.now(),
      namn,
      osa,
      specialkost,
      plusOne,
      bord
    };


    setGaster([...gaster, nyGast]);

    setNamn("");
    setOsa("Väntar");
    setSpecialkost("Ingen");
    setPlusOne(false);
    setBord("");
    setVisarForm(false);
  }


  function taBort(id:number) {

    setGaster(
      gaster.filter(gast => gast.id !== id)
    );

  }


  return (

    <main className="min-h-screen bg-green-950 p-6">

      <div className="mx-auto max-w-5xl">


        <div className="flex justify-between items-center mb-6">

          <h1 className="text-4xl text-white font-serif">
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

          <div className="bg-stone-50 rounded-3xl p-6 mb-6">

            <input
              className="w-full rounded-xl border p-3 text-black mb-3"
              placeholder="Namn"
              value={namn}
              onChange={(e)=>setNamn(e.target.value)}
            />


            <select
              className="w-full rounded-xl border p-3 text-black mb-3"
              value={osa}
              onChange={(e)=>setOsa(e.target.value)}
            >
              <option>Väntar</option>
              <option>Kommer</option>
              <option>Kan inte komma</option>
            </select>


            <input
              className="w-full rounded-xl border p-3 text-black mb-3"
              placeholder="Specialkost"
              value={specialkost}
              onChange={(e)=>setSpecialkost(e.target.value)}
            />


            <label className="text-black flex gap-2 mb-3">

              <input
                type="checkbox"
                checked={plusOne}
                onChange={(e)=>setPlusOne(e.target.checked)}
              />

              Plus one

            </label>


            <input
              className="w-full rounded-xl border p-3 text-black mb-3"
              placeholder="Bord"
              value={bord}
              onChange={(e)=>setBord(e.target.value)}
            />


            <button
              onClick={laggTillGast}
              className="rounded-xl bg-green-800 px-5 py-3 text-white"
            >
              Spara gäst
            </button>

          </div>

        )}



        <div className="grid gap-5 md:grid-cols-2">


          {gaster.map((gast)=>(

            <div
              key={gast.id}
              className="rounded-3xl bg-stone-50 p-6 shadow"
            >

              <h2 className="text-2xl text-black font-semibold">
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
                onClick={()=>taBort(gast.id)}
                className="mt-4 text-red-600"
              >
                Ta bort
              </button>


            </div>

          ))}


        </div>


      </div>

    </main>

  );

}