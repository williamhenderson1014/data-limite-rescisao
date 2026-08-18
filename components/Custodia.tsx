import { ATIVO, CUSTODIA } from "@/lib/dados";
import { curta, porExtenso, somarDias } from "@/lib/prazos";
import { Codigo } from "./Icones";

export default function Custodia({ hoje }: { hoje: string }) {
  return (
    <div className="custodia">
      <div className="ficha-ativo">
        <div className="ficha-ativo-topo">
          <div>
            <div className="codigo">{ATIVO.codigo}</div>
            <h3>{ATIVO.nome}</h3>
          </div>
          <div className="etiqueta-qr">
            <Codigo tamanho={84} />
          </div>
        </div>
        <dl className="dados">
          <div className="dado">
            <dt>Local</dt>
            <dd>{ATIVO.local}</dd>
          </div>
          <div className="dado">
            <dt>Responsável atual</dt>
            <dd>{ATIVO.responsavel}</dd>
          </div>
          <div className="dado">
            <dt>Nota fiscal</dt>
            <dd>{ATIVO.nota}</dd>
          </div>
          <div className="dado">
            <dt>Garantia</dt>
            <dd style={{ color: "var(--sinal)" }}>
              vence em {ATIVO.garantiaEmDias} dias, {curta(somarDias(hoje, ATIVO.garantiaEmDias))}
            </dd>
          </div>
        </dl>
      </div>

      <div className="trilha">
        <div className="trilha-cabeca">Histórico de custódia, não editável</div>
        {CUSTODIA.map((c) => (
          <div className="passo" key={c.emDias}>
            <div className="passo-texto">
              De {c.de} para {c.para}
            </div>
            <div className="passo-meta">
              {curta(somarDias(hoje, c.emDias))}, {c.hora}, registrado por {c.por}
            </div>
          </div>
        ))}
        <div className="passo">
          <div className="passo-texto" style={{ color: "var(--tenue)" }}>
            Próxima transferência entra aqui, com quem passou, quem recebeu e a hora
          </div>
          <div className="passo-meta">A ficha foi aberta pela câmera em {porExtenso(hoje)}</div>
        </div>
      </div>
    </div>
  );
}
