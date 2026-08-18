import { Sentinela } from "./Icones";

export default function Cabecalho() {
  return (
    <header className="cabecalho">
      <div className="envelope cabecalho-linha">
        <a href="#topo" className="marca">
          <Sentinela tamanho={24} />
          <span className="marca-nome">Vigília</span>
          <span className="marca-sufixo">Guardião operacional</span>
        </a>
        <nav className="navegacao" aria-label="Seções">
          <a href="#rescisao">Data limite</a>
          <a href="#modulos">Módulos</a>
          <a href="#patrimonio">Patrimônio</a>
        </nav>
        <a className="botao botao-cheio botao-pequeno" href="#rescisao">
          Ver um contrato
        </a>
      </div>
    </header>
  );
}
