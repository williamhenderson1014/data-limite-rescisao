import { ACOMPANHAMENTOS, AGUARDANDO, PROXIMOS, contratosDe } from "@/lib/dados";
import { diaDaSemana, lerContrato, porExtenso } from "@/lib/prazos";

export default function PainelAtencao({ hoje }: { hoje: string }) {
  const leituras = contratosDe(hoje).map((c) => ({ contrato: c, leitura: lerContrato(c, hoje) }));
  const perdidos = leituras.filter((l) => l.leitura.situacao === "perdida");
  const criticos = leituras.filter((l) => l.leitura.situacao === "critico");

  return (
    <div className="painel">
      <div className="painel-topo">
        <span className="painel-titulo">Exige sua atenção</span>
        <span className="painel-data">
          {diaDaSemana(hoje)}, {porExtenso(hoje)}
        </span>
      </div>

      <div className="bloco">
        <div className="bloco-cabeca">
          <span className="marcador urgente" />
          Atrasados e ações de hoje
        </div>
        {perdidos.map(({ contrato, leitura }) => (
          <div className="item" key={contrato.id}>
            <span className="item-texto">
              {contrato.titulo}, janela de aviso prévio já fechada
            </span>
            <span className="item-nota urgente">há {Math.abs(leitura.diasAteLimite)} dias</span>
          </div>
        ))}
        {criticos.map(({ contrato, leitura }) => (
          <div className="item" key={contrato.id}>
            <span className="item-texto">{contrato.titulo}, data limite de rescisão</span>
            <span className="item-nota urgente">em {leitura.diasAteLimite} dias</span>
          </div>
        ))}
        {ACOMPANHAMENTOS.map((a) => (
          <div className="item" key={a.assunto}>
            <span className="item-texto">{a.assunto}</span>
            <span className={`item-nota${a.atrasoEmDias > 0 ? " urgente" : ""}`}>
              {a.atrasoEmDias > 0 ? `atrasado ${a.atrasoEmDias} dias` : "retorno hoje"}
            </span>
          </div>
        ))}
      </div>

      <div className="bloco">
        <div className="bloco-cabeca">
          <span className="marcador morno" />
          Aguardando terceiros
        </div>
        <div className="contagens">
          {AGUARDANDO.map((g) => (
            <span className="contagem" key={g.categoria}>
              {g.categoria} <b>{g.quantidade}</b>
            </span>
          ))}
        </div>
      </div>

      <div className="bloco">
        <div className="bloco-cabeca">
          <span className="marcador" />
          Próximos eventos
        </div>
        {PROXIMOS.map((e) => (
          <div className="item" key={e.titulo}>
            <span className="item-texto">
              {e.titulo}
              <br />
              <span style={{ color: "var(--tenue)", fontSize: "12.5px" }}>{e.detalhe}</span>
            </span>
            <span className="item-nota">em {e.emDias} dias</span>
          </div>
        ))}
      </div>
    </div>
  );
}
