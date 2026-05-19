import Link from "next/link"; 

export default function Header() {
  return (
    <header className="w-full bg-slate-900 border-b border-slate-800 px-8 py-4 flex items-center justify-between"> 
      {/* Logo com uma fonte um pouco mais moderna */}
      <h1 className="text-xl font-extrabold tracking-tight text-red-500">
        Meu projeto
      </h1>
      
      {/* Navegação limpa, sem as tags <br/> */}
      <nav className="flex items-center space-x-6">
        <Link 
          href="/boasvindas" 
          className="text-sm font-medium text-slate-300 hover:text-orange-500 transition-colors duration-200"
        >
          Boas vindas
        </Link>
        <Link 
          href="/sobre"  
          className="text-sm font-medium text-slate-300 hover:text-orange-500 transition-colors duration-200"
        >
          Sobre
        </Link>
        <Link 
          href="/contato"  
          className="text-sm font-medium text-slate-300 hover:text-orange-500 transition-colors duration-200"
        >
          Contato
        </Link>
      </nav>
    </header>
  );
}