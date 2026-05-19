interface TituloProps {
  titulo: string;
  subtitulo: string;
}

export default function Titulo(props: TituloProps) {
  return (
   
    <div className="text-center my-8 md:my-12 animate-fade-in">
      
      
      <span className="text-xs font-semibold tracking-widest text-red-500 uppercase">
        {props.subtitulo || "Bem-vindo de volta"}
      </span>
      
   
      <h1 className="mt-2 text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-slate-100 via-slate-200 to-red-500 bg-clip-text text-transparent">
        {props.titulo || "Página Inicial"}
      </h1>
      
      
      <div className="mt-4 mx-auto w-12 h-1 bg-gradient-to-r from-red-600 to-orange-500 rounded-full" />
      
    </div>
  );
}





