import Link from "next/link";

// Corrigido o nome da função para condizer com a página e usar letra maiúscula
export default function SobrePage() {
  return (
    <div className="flex flex-col min-h-screen justify-center items-center bg-slate-900 px-4"> 
      
      {/* Card centralizado com a mesma identidade visual */}
      <div className="w-full max-w-md p-8 rounded-2xl bg-slate-800/50 border border-slate-800 text-center backdrop-blur-sm shadow-xl">
        
        {/* Título da página */}
        <h1 className="text-3xl font-extrabold tracking-tight text-red-500 mb-4">
          Sobre o Projeto
        </h1>
        
        {/* Bloco de texto para a sua descrição */}
        <div className="text-sm text-slate-300 leading-relaxed space-y-3 mb-8 text-justify">
          <p>
            Este é um espaço dedicado para contar um pouco mais sobre quem você é, 
            quais são os seus objetivos e o que motivou a criação deste projeto.
          </p>
          <p>
            Feito com <span className="text-red-500">❤️</span> utilizando as tecnologias mais modernas 
            do mercado, como Next.js, React e Tailwind CSS para criar interfaces incríveis e rápidas.
          </p>
        </div>

        {/* Link de voltar padronizado com animação */}
        <nav className="border-t border-slate-800 pt-4 flex justify-center">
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