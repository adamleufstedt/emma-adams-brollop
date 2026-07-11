"use client";

import { useEffect, useState } from "react";


type Handelse = {
  id: number;
  tid: string;
  titel: string;
  beskrivning: string;
};


export default function Schema() {


  const [handelser, setHandelser] = useState<Handelse[]>([]);
  const [laddat, setLaddat] = useState(false);


  const [tid, setTid] = useState("");
  const [titel, setTitel] = useState("");
  const [beskrivning, setBeskrivning] = useState("");



  useEffect(() => {

    const sparat = localStorage.getItem("schema");

    if (sparat) {
      setHandelser(JSON.parse(sparat));
    }

    setLaddat(true);

  }, []);



  useEffect(() => {

    if (laddat) {

      localStorage.setItem(
        "schema",
        JSON.stringify(handelser)
      );

    }

  }, [handelser, laddat]);




  function laggTillHandelse() {

    if (!tid || !titel) return;


    const ny: Handelse = {

      id: Date.now(),

      tid,

      titel,

      beskrivning,

    };


    setHandelser((gamla)=>[
      ...gamla,
      ny
    ]);


    setTid("");
    setTitel("");
    setBeskrivning("");

  }




  function taBort(id:number){

    setHandelser((gamla)=>
      gamla.filter(
        (h)=>h.id !== id
      )
    );

  }




  return (

    <div>


      <h1 className="mb-8 text-4xl font-serif text-white">
        🗓️ Bröllopsschema
      </h1>




      <div className="mb-8 rounded-3xl bg-stone-50 p-6">


        <input
          className="mb-3 w-full rounded-xl border p-3 text-black"
          placeholder="Tid (ex 17:00)"
          value={tid}
          onChange={(e)=>setTid(e.target.value)}
        />


        <input
          className="mb-3 w-full rounded-xl border p-3 text-black"
          placeholder="Titel"
          value={titel}
          onChange={(e)=>setTitel(e.target.value)}
        />


        <textarea

          className="mb-3 w-full rounded-xl border p-3 text-black"

          placeholder="Beskrivning"

          value={beskrivning}

          onChange={(e)=>setBeskrivning(e.target.value)}

        />



        <button

          onClick={laggTillHandelse}

          className="rounded-xl bg-green-900 px-5 py-3 text-white"

        >

          Lägg till

        </button>


      </div>





      <div className="space-y-5">


        {handelser.map((h)=>(


          <div

            key={h.id}

            className="rounded-3xl bg-white p-6"

          >


            <p className="text-xl font-semibold text-green-900">

              🕒 {h.tid}

            </p>


            <h2 className="text-2xl font-semibold text-black">

              {h.titel}

            </h2>



            <p className="mt-2 text-gray-700">

              {h.beskrivning}

            </p>



            <button

              onClick={()=>taBort(h.id)}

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