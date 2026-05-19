interface CartaoProps {
  titulo: string;
  descricao: string;
  cancelar: string;
  editar: string;
  acao: string;
}

export default function Cartao(props: CartaoProps) {
  return (
    // Largura responsiva (w-full em celulares, max-w-xl para não esticar demais) 
    // com o efeito de vidro escuro padronizado
    <div className="w-full max-w-xl bg-slate-800/50 border border-slate-800 rounded-2xl p-6 backdrop-blur-sm shadow-xl">
      
      {/* Título do Cartão */}
      <div className="mb-3">
        
        <h1 className="text-2xl font-bold tracking-tight text-slate-100">
          {props.titulo || "Título do Cartão"}
        </h1>
      </div>
      
      {/* Corpo do Texto */}
      <div className="mb-6">
        <p className="text-sm text-slate-300 leading-relaxed text-justify">
          {props.descricao || "Descrição do cartão"}
        </p>
      </div>
      
      {/* Área de Ações (Botões alinhados à direita) */}
      <div className="flex flex-wrap gap-3 justify-end">
        
        {/* Botão Cancelar (Secundário - discreto) */}
        <button className="px-4 py-2.5 rounded-xl bg-slate-700/50 hover:bg-slate-700 text-slate-300 text-sm font-medium transition-colors duration-200">
          {props.cancelar || "Cancelar"}
        </button>

        {/* Botão Editar (Neutro/Aviso sutil) */}
        <button className="px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 hover:border-slate-600 text-slate-200 text-sm font-medium transition-colors duration-200">
          {props.editar || "Editar"}
        </button>
        
        {/* Botão Ação (Principal - Vermelho padrão do seu projeto) */}
        <button className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-sm font-semibold shadow-lg shadow-red-900/20 transition-colors duration-200">
          {props.acao || "Ação"}
        </button>

      </div>
    </div>
  );
}