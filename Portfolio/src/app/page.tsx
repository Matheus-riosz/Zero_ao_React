import { Section } from "lucide-react";
import Link from "next/link";


export default function Home() {
  return (

  <div className="flex flex-col items-center justify-center min-h-screen py-2">
  <section className="flex flex-col items-center justify-center w-full flex-1 px-20 text-center">
    <h1 className="text-6xl ">Bem vindo ao meu <span className="text-blue-600">Portifólio</span></h1>
    <p className="mt-3 text-2xl">Comece a construir seu portifólio hoje!</p>

    <div className="flex flex-wrap items-center justify-around max-w-4xl mt-6 sm:w-full">
      <Link href="/portifolio" className="p-6 text-left border rounded-xl hover:text-blue-600 focus:text-blue-600">
    
        <h2 className="text-2xl font-semibold">Ver portifólio</h2>
      <p className="mt-4 text-xl">Explore trabalhos realizados! </p>
    </Link>
      <Link href="/admin" className="p-6 text-left border rounded-xl hover:text-blue-600 focus:text-blue-600">  
         <h2 className="text-2xl font-semibold" >Area administrativa</h2>
              <p className="mt-4 text-xl"> gerenciar seu portifólio.(requer login)</p>
      </Link>
     </div>
  </section>
  <section>
    <div className="w-full px-20 bg-secondary ">
      <h2 className="text-4xl font-bold mb-4">Sobre o projeto </h2>
      <p className="text-xl mb-4">Este projeto é um portifólio pessoal, desenvolvido com Next.js e Tailwind CSS. Ele serve como uma vitrine para meus trabalhos e projetos, permitindo que os visitantes explorem minhas habilidades e experiências.
      </p>
      <p className="text-xl">Explore as diferentes seções para conhecer mais sobre meu trabalho e experiência.</p>
    </div>
  </section>
 </div>
  );
}