import Link from "next/link";

// Ajustado para maiúscula (padrão React)
export default function ContatoPage() {
  return (
    <div className="flex flex-col min-h-screen justify-center items-center bg-slate-900 px-4"> 
      
      {/* Card centralizado */}
      <div className="w-full max-w-sm p-8 rounded-2xl bg-slate-800/50 border border-slate-800 text-center backdrop-blur-sm shadow-xl">
        
        {/* Título da página */}
        <h1 className="text-3xl font-extrabold tracking-tight text-red-500 mb-2">
          Contato
        </h1>
        
        {/* Subtítulo ou breve descrição */}
        <p className="text-sm text-slate-400 mb-6">
          Entre em contato ou mande uma mensagem!
        </p>

        {/* Espaço para você colocar suas informações no futuro */}
        <div className="text-sm text-slate-300 mb-8 space-y-2">
          <p>📧 email@exemplo.com</p>
          <p>💼 github.com/seu-usuario</p>
        </div>

        {/* Link de voltar com a mesma animação na setinha */}
        <nav className="border-t border-slate-800 pt-4">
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