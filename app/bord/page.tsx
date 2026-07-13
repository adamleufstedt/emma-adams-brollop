"use client";

import { useEffect, useState } from "react";

type Bord = {
  id: number;
  namn: string;
  platser: number;
};
type Gast = {
  id: number;
  namn: string;
  bord: string;
  bordId: number | null;
};


export default function Bord() {

  const [bord, setBord] = useState<Bord[]>([]);
  const [gaster, setGaster] = useState<Gast[]>([]);
  const [laddat, setLaddat] = useState(false);

  const [namn, setNamn] = useState("");
  const [platser, setPlatser] = useState("");


  useEffect(() => {

  const sparat = localStorage.getItem("bord");

  if (sparat) {
    setBord(JSON.parse(sparat));
  }


  const sparadeGaster = localStorage.getItem("gaster");

  if (sparadeGaster) {
    setGaster(JSON.parse(sparadeGaster));
  }


  setLaddat(true);

}, []);



  useEffect(() => {

    if (laddat) {

      localStorage.setItem(
        "bord",
        JSON.stringify(bord)
      );

    }

  }, [bord, laddat]);



  function laggTillBord() {

    if (!namn || !platser) return;


    const nyttBord:Bord = {
      id: Date.now(),
      namn,
      platser:Number(platser),
    };


    setBord((gamla)=>[
      ...gamla,
      nyttBord
    ]);


    setNamn("");
    setPlatser("");

  }



  function taBort(id:number){

    setBord((gamla)=>
      gamla.filter(
        (bord)=>bord.id !== id
      )
    );

  }



  return (

    <div>


      <h1 className="mb-8 text-4xl font-serif text-white">
        🪑 Bordsplacering
      </h1>



      <div className="mb-8 rounded-3xl bg-stone-50 p-6">


        <input
          className="mb-3 w-full rounded-xl border p-3 text-black"
          placeholder="Namn på bord"
          value={namn}
          onChange={(e)=>setNamn(e.target.value)}
        />


        <input
          className="mb-3 w-full rounded-xl border p-3 text-black"
          placeholder="Antal platser"
          type="number"
          value={platser}
          onChange={(e)=>setPlatser(e.target.value)}
        />


        <button
          onClick={laggTillBord}
          className="rounded-xl bg-green-900 px-5 py-3 text-white"
        >
          Lägg till bord
        </button>


      </div>




      <div className="grid gap-6 md:grid-cols-3">


        {bord.map((bord)=>(


          <div
            key={bord.id}
            className="rounded-3xl bg-white p-6"
          >


            <h2 className="text-2xl font-semibold text-black">
              🪑 {bord.namn}
            </h2>


            <p className="mt-2 text-gray-700">
              Platser: {bord.platser}
            </p>
            <div className="mt-4">

  <p className="font-semibold text-black">
    Gäster:
  </p>


  {gaster
  .filter((gast) => gast.bordId === bord.id)
  .map((gast) => (

      <p
        key={gast.id}
        className="text-gray-700"
      >
        👤 {gast.namn}
      </p>

    ))}


  <p className="mt-2 text-sm text-gray-500">
    {
      gaster.filter(
  (gast) => gast.bordId === bord.id
).length
    } / {bord.platser} platser använda
  </p>

</div>


            <button
              onClick={() => taBort(bord.id)}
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