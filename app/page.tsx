import Titulo from "@/components/Titulo";
import BoasVindas from "@/components/BoasVindas";
import Cartao from "@/components/Cartao";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-900 text-slate-100 flex flex-col">
      {/* Removeu a linha do <Header /> daqui */}

      <div className="flex-1 max-w-5xl w-full mx-auto px-6 py-8 flex flex-col items-center">
        <Titulo titulo="Página Inicial" subtitulo="Bem-vindo de volta" />

        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-start mt-4">
          <div className="flex flex-col gap-4">
            <h2 className="text-sm font-semibold tracking-wider text-slate-400 uppercase px-1">
              Usuários Recentes
            </h2>
            <BoasVindas nome="Beatriz" />
            <BoasVindas nome="Ana Clara" />
            <BoasVindas nome="Nicolly" />
            <BoasVindas nome="Lorena" />
          </div>

          <div className="flex flex-col gap-4">
            <h2 className="text-sm font-semibold tracking-wider text-slate-400 uppercase px-1">
              Painel de Controle
            </h2>
            <Cartao 
              titulo="Cartão de Controle" 
              descricao="Este é um cartão de exemplo para demonstração." 
              cancelar="Cancelar" 
              editar="Editar" 
              acao="Ação" 
            />
          </div>
        </div>
      </div>
    </main>
  );
}