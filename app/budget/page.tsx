"use client";

import { useEffect, useState } from "react";

type Kostnad = {
  id: number;
  namn: string;
  budget: number;
  betalt: number;
};

export default function Budget() {

  const [kostnader, setKostnader] = useState<Kostnad[]>([]);
  const [laddat, setLaddat] = useState(false);

  const [namn, setNamn] = useState("");
  const [budget, setBudget] = useState("");
  const [betalt, setBetalt] = useState("");

  const [visarForm, setVisarForm] = useState(false);


  useEffect(() => {

    const sparat = localStorage.getItem("budget");

    if (sparat) {
      setKostnader(JSON.parse(sparat));
    }

    setLaddat(true);

  }, []);


  useEffect(() => {

    if (laddat) {
      localStorage.setItem(
        "budget",
        JSON.stringify(kostnader)
      );
    }

  }, [kostnader, laddat]);


  function laggTillKostnad() {

    if (!namn || !budget) return;


    const nyKostnad: Kostnad = {
      id: Date.now(),
      namn,
      budget: Number(budget),
      betalt: Number(betalt) || 0,
    };


    setKostnader((gamla) => [
      ...gamla,
      nyKostnad
    ]);


    setNamn("");
    setBudget("");
    setBetalt("");
    setVisarForm(false);

  }


  function taBort(id:number) {

    setKostnader((gamla) =>
      gamla.filter((kostnad) => kostnad.id !== id)
    );

  }


  const totalBudget = kostnader.reduce(
    (summa, kostnad) => summa + kostnad.budget,
    0
  );


  const totaltBetalt = kostnader.reduce(
    (summa, kostnad) => summa + kostnad.betalt,
    0
  );


  return (

    <div>


      <div className="mb-8 flex justify-between">

        <h1 className="text-4xl font-serif text-white">
          💰 Budget
        </h1>


        <button
          onClick={() => setVisarForm(true)}
          className="rounded-xl bg-green-700 px-5 py-3 text-white"
        >
          + Lägg till kostnad
        </button>


      </div>


      <div className="mb-8 grid gap-4 md:grid-cols-3">


        <div className="rounded-3xl bg-stone-50 p-5">
          <p className="text-gray-600">
            Total budget
          </p>
          <p className="text-3xl text-black">
            {totalBudget} kr
          </p>
        </div>


        <div className="rounded-3xl bg-stone-50 p-5">
          <p className="text-gray-600">
            Betalt
          </p>
          <p className="text-3xl text-black">
            {totaltBetalt} kr
          </p>
        </div>


        <div className="rounded-3xl bg-stone-50 p-5">
          <p className="text-gray-600">
            Kvar
          </p>
          <p className="text-3xl text-black">
            {totalBudget - totaltBetalt} kr
          </p>
        </div>


      </div>



      {visarForm && (

        <div className="mb-8 rounded-3xl bg-stone-50 p-6">


          <input
            className="mb-3 w-full rounded-xl border p-3 text-black"
            placeholder="Vad gäller kostnaden?"
            value={namn}
            onChange={(e)=>setNamn(e.target.value)}
          />


          <input
            className="mb-3 w-full rounded-xl border p-3 text-black"
            placeholder="Budget (kr)"
            type="number"
            value={budget}
            onChange={(e)=>setBudget(e.target.value)}
          />


          <input
            className="mb-3 w-full rounded-xl border p-3 text-black"
            placeholder="Betalt (kr)"
            type="number"
            value={betalt}
            onChange={(e)=>setBetalt(e.target.value)}
          />


          <button
            onClick={laggTillKostnad}
            className="rounded-xl bg-green-900 px-5 py-3 text-white"
          >
            Spara
          </button>


        </div>

      )}



      <div className="grid gap-5 md:grid-cols-2">


        {kostnader.map((kostnad)=>(


          <div
            key={kostnad.id}
            className="rounded-3xl bg-stone-50 p-6"
          >

            <h2 className="text-2xl font-semibold text-black">
              {kostnad.namn}
            </h2>


            <p className="text-gray-700">
              💰 Budget: {kostnad.budget} kr
            </p>


            <p className="text-gray-700">
              💳 Betalt: {kostnad.betalt} kr
            </p>


            <p className="text-gray-700">
              📌 Kvar: {kostnad.budget - kostnad.betalt} kr
            </p>


            <button
              onClick={() => taBort(kostnad.id)}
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