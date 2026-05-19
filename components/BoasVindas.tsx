interface BoasVindasProps {
    nome: string;
}
export default function BoasVindas(props: BoasVindasProps){
    return(
        <p className="text-lg text-shadow-lg">
            Bem vindo a minha página, {props.nome}!
        </p>
    );
}
