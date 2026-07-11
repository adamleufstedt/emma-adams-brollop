"use client";

import { useEffect, useState } from "react";

type Uppgift = {
  id: number;
  text: string;
  klar: boolean;
};


export default function Todo() {

  const [uppgifter, setUppgifter] = useState<Uppgift[]>([]);
  const [laddat, setLaddat] = useState(false);

  const [nyUppgift, setNyUppgift] = useState("");


  useEffect(() => {

    const sparat = localStorage.getItem("todo");

    if (sparat) {
      setUppgifter(JSON.parse(sparat));
    }

    setLaddat(true);

  }, []);



  useEffect(() => {

    if (laddat) {
      localStorage.setItem(
        "todo",
        JSON.stringify(uppgifter)
      );
    }

  }, [uppgifter, laddat]);



  function laggTillUppgift() {

    if (!nyUppgift.trim()) return;


    const ny: Uppgift = {
      id: Date.now(),
      text: nyUppgift,
      klar: false,
    };


    setUppgifter((gamla) => [
      ...gamla,
      ny
    ]);


    setNyUppgift("");

  }



  function andratStatus(id:number) {

    setUppgifter((gamla)=>
      gamla.map((uppgift)=>
        uppgift.id === id
        ? {
            ...uppgift,
            klar: !uppgift.klar
          }
        : uppgift
      )
    );

  }



  function taBort(id:number) {

    setUppgifter((gamla)=>
      gamla.filter(
        (uppgift)=>uppgift.id !== id
      )
    );

  }



  const kvar = uppgifter.filter(
    (uppgift)=> !uppgift.klar
  ).length;



  return (

    <div>


      <div className="mb-8 flex justify-between">

        <h1 className="text-4xl font-serif text-white">
          ✅ Att göra
        </h1>


      </div>



      <div className="mb-8 rounded-3xl bg-stone-50 p-6">


        <input
          className="mb-3 w-full rounded-xl border p-3 text-black"
          placeholder="Ny uppgift..."
          value={nyUppgift}
          onChange={(e)=>setNyUppgift(e.target.value)}
        />


        <button
          onClick={laggTillUppgift}
          className="rounded-xl bg-green-900 px-5 py-3 text-white"
        >
          Lägg till
        </button>


      </div>




      <div className="mb-6 rounded-3xl bg-white p-6">

        <p className="text-gray-600">
          Uppgifter kvar
        </p>

        <p className="text-4xl text-black">
          {kvar}
        </p>

      </div>




      <div className="space-y-4">


        {uppgifter.map((uppgift)=>(


          <div
            key={uppgift.id}
            className="flex items-center justify-between rounded-3xl bg-white p-5"
          >


            <button
              onClick={() =>
                andratStatus(uppgift.id)
              }
              className="flex items-center gap-3"
            >

              <span className="text-2xl">
                {uppgift.klar ? "☑️" : "⬜"}
              </span>


              <span
                className={
                  uppgift.klar
                  ? "text-gray-400 line-through"
                  : "text-black"
                }
              >
                {uppgift.text}
              </span>


            </button>



            <button
              onClick={() =>
                taBort(uppgift.id)
              }
              className="text-red-600"
            >
              Ta bort
            </button>


          </div>


        ))}


      </div>


    </div>

  );
}