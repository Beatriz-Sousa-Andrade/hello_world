import Link from "next/link";

// Ajustei o nome da função para começar com letra maiúscula (padrão do React/Next.js)
export default function BoasVindasPage() {
  const nome = 'João';
  const mensagem = 'Boas-vindas';

  return (
    <div className="flex flex-col min-h-screen justify-center items-center bg-slate-900 px-4"> 
    
      <div className="w-full max-w-sm p-8 rounded-2xl bg-slate-800/50 border border-slate-800 text-center backdrop-blur-sm shadow-xl">
        
        
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-100 mb-6">
          {mensagem}, <span className="text-red-500">{nome}</span>!
        </h1>

       
        <nav>
          <Link 
            href="/" 
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-slate-200 transition-colors duration-200 group"
          >
            
            <span className="transform group-hover:-translate-x-1 transition-transform duration-200">
              ←
            </span>
            Voltar para a Home
          </Link>
        </nav>
        
      </div>
    </div>
  );
}