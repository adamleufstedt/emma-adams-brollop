"use client";

import { useEffect, useState } from "react";

export default function Home() {

  const [antalGaster, setAntalGaster] = useState(0);
  const [kommer, setKommer] = useState(0);
  const [vantar, setVantar] = useState(0);
  const [kanInteKomma, setKanInteKomma] = useState(0);
  const [budget, setBudget] = useState(0);
  const [betalt, setBetalt] = useState(0);
  const [todoKvar, setTodoKvar] = useState(0);
  const [nastaHandelse, setNastaHandelse] = useState<any>(null);
  const [antalBord, setAntalBord] = useState(0);
  const [antalPlatser, setAntalPlatser] = useState(0);


  useEffect(() => {

    const sparadeGaster = localStorage.getItem("gaster");

    if (sparadeGaster) {
  const lista = JSON.parse(sparadeGaster);

  setAntalGaster(lista.length);

  setKommer(
    lista.filter((gast:any) => gast.osa === "Kommer").length
  );

  setVantar(
    lista.filter((gast:any) => gast.osa === "Väntar").length
  );

  setKanInteKomma(
    lista.filter((gast:any) => gast.osa === "Kan inte komma").length
  );
}


    const sparadBudget = localStorage.getItem("budget");

    if (sparadBudget) {

      const lista = JSON.parse(sparadBudget);


      const totalBudget = lista.reduce(
        (summa: number, kostnad: any) =>
          summa + kostnad.budget,
        0
      );


      const totaltBetalt = lista.reduce(
        (summa: number, kostnad: any) =>
          summa + kostnad.betalt,
        0
      );


      setBudget(totalBudget);
      setBetalt(totaltBetalt);

    }
const sparadTodo = localStorage.getItem("todo");

if (sparadTodo) {
  const lista = JSON.parse(sparadTodo);

  const kvar = lista.filter(
    (uppgift:any) => !uppgift.klar
  ).length;

  setTodoKvar(kvar);
}

  const sparadSchema = localStorage.getItem("schema");

if (sparadSchema) {

  const lista = JSON.parse(sparadSchema);

  if (lista.length > 0) {
    setNastaHandelse(lista[0]);
  }

const sparadeBord = localStorage.getItem("bord");

if (sparadeBord) {

  const lista = JSON.parse(sparadeBord);

  setAntalBord(lista.length);

  const platser = lista.reduce(
    (summa:number, bord:any) =>
      summa + bord.platser,
    0
  );

  setAntalPlatser(platser);

}}}, []);
  



  return (
    <main className="min-h-screen bg-green-950 p-6">

      <div className="mx-auto max-w-5xl">


        <header className="rounded-3xl bg-stone-50 p-10 shadow">

  <p className="text-sm uppercase tracking-widest text-green-700">
    Bröllopsplanering
  </p>


  <h1 className="mt-3 text-5xl font-serif text-green-950">
    Emma & Adams Bröllop 💍
  </h1>


  <p className="mt-4 text-2xl font-serif text-green-800">
    Vår resa mot den stora dagen
  </p>


  <div className="mt-6 rounded-2xl bg-green-50 p-4">

    <p className="text-lg text-green-900">
      📅 Datum: TBD
    </p>

  </div>


  <p className="mt-5 text-green-700">
    Här samlar vi allt inför vårt bröllop 🌿
  </p>
</header>
<section className="mt-6 rounded-3xl bg-green-900 p-8 text-white shadow">

  <h2 className="text-2xl font-serif">
    🌿 Planeringsöversikt
  </h2>


  <div className="mt-5 grid gap-4 md:grid-cols-6">


    <div>
      <p className="text-sm text-green-200">
        Gäster
      </p>

      <p className="text-3xl font-semibold">
        {antalGaster}
      </p>
    </div>


    <div>
      <p className="text-sm text-green-200">
        Bord
      </p>

      <p className="text-3xl font-semibold">
        {antalBord}
      </p>
    </div>


    <div>
      <p className="text-sm text-green-200">
        Uppgifter kvar
      </p>

      <p className="text-3xl font-semibold">
        {todoKvar}
      </p>
    </div>
    <div>
  <p className="text-sm text-green-200">
    🟢 Kommer
  </p>

  <p className="text-3xl font-semibold">
    {kommer}
  </p>
</div>

<div>
  <p className="text-sm text-green-200">
    🟡 Väntar
  </p>

  <p className="text-3xl font-semibold">
    {vantar}
  </p>
</div>

<div>
  <p className="text-sm text-green-200">
    🔴 Kan inte
  </p>

  <p className="text-3xl font-semibold">
    {kanInteKomma}
  </p>
</div>


  </div>

</section>


        <section className="mt-6 grid gap-6 md:grid-cols-4">
          <section className="mt-6 rounded-3xl bg-white p-8 shadow">

  <h2 className="text-2xl font-serif text-green-900">
    🗓️ Nästa på schemat
  </h2>


  {nastaHandelse ? (

    <div className="mt-4">

      <p className="text-xl text-green-900">
        🕒 {nastaHandelse.tid}
      </p>

      <p className="text-2xl font-semibold text-black">
        {nastaHandelse.titel}
      </p>

      <p className="mt-2 text-gray-600">
        {nastaHandelse.beskrivning}
      </p>

    </div>

  ) : (

    <p className="mt-3 text-gray-500">
      Inget schema ännu
    </p>

  )}

</section>


          <div className="rounded-3xl bg-stone-50 p-6 shadow">

  <p className="text-3xl">
    👥
  </p>

  <h2 className="mt-3 text-xl font-semibold text-green-950">
    Gäster
  </h2>

  <p className="mt-3 text-4xl font-semibold text-gray-900">
    {antalGaster}
  </p>

  <p className="text-gray-600">
    personer bjudna
  </p>

</div>




          <div className="rounded-3xl bg-stone-50 p-6 shadow">

            <h2 className="text-xl font-semibold text-green-950">
              💰 Budget
            </h2>

            <p className="mt-2 text-3xl text-gray-900">
              {budget.toLocaleString()} kr
            </p>

            <p className="text-gray-500">
              Total budget
            </p>

            <p className="mt-2 text-sm text-gray-600">
              Betalt: {betalt.toLocaleString()} kr
            </p>

          </div>





          <div className="rounded-3xl bg-stone-50 p-6 shadow">

            <h2 className="text-xl font-semibold text-green-950">
              ✅ Att göra
            </h2>

            <p className="mt-2 text-3xl text-gray-900">
              {todoKvar}
            </p>

            <p className="text-gray-500">
              Uppgifter kvar
            </p>

          </div>
          <div className="rounded-3xl bg-stone-50 p-6 shadow">

  <p className="text-3xl">
    🪑
  </p>

  <h2 className="mt-3 text-xl font-semibold text-green-950">
    Bordsplacering
  </h2>

  <p className="mt-3 text-4xl font-semibold text-gray-900">
    {antalBord}
  </p>

  <p className="text-gray-600">
    bord skapade
  </p>

  <p className="mt-2 text-sm text-gray-500">
    {antalPlatser} platser totalt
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