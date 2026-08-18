"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { contratosDe } from "@/lib/dados";
import {
  Contrato,
  ROTULO,
  curta,
  diferencaEmDias,
  lerContrato,
  moeda,
  porExtenso,
  somarMeses,
} from "@/lib/prazos";
import { Confere, Espera } from "./Icones";

function useContagem(valor: number) {
  const [mostrado, setMostrado] = useState(valor);
  const anterior = useRef(valor);

  useEffect(() => {
    const de = anterior.current;
    const para = valor;
    anterior.current = valor;
    if (de === para) return;

    const duracao = 480;
    let inicio = 0;
    let quadro = 0;

    const passo = (t: number) => {
      if (!inicio) inicio = t;
      const p = Math.min(1, (t - inicio) / duracao);
      const suave = 1 - Math.pow(1 - p, 3);
      setMostrado(Math.round(de + (para - de) * suave));
      if (p < 1) quadro = requestAnimationFrame(passo);
    };

    quadro = requestAnimationFrame(passo);
    return () => cancelAnimationFrame(quadro);
  }, [valor]);

  return mostrado;
}

export default function MotorRescisao({ hoje }: { hoje: string }) {
  const CONTRATOS = useMemo(() => contratosDe(hoje), [hoje]);
  const [id, setId] = useState(CONTRATOS[0].id);
  const original = CONTRATOS.find((c) => c.id === id) as Contrato;

  const [fim, setFim] = useState(original.fim);
  const [diasAviso, setDiasAviso] = useState(original.diasAviso);
  const [automatica, setAutomatica] = useState(original.renovacaoAutomatica);
  const [duracao, setDuracao] = useState(original.duracaoMeses);

  const trocar = (novo: Contrato) => {
    setId(novo.id);
    setFim(novo.fim);
    setDiasAviso(novo.diasAviso);
    setAutomatica(novo.renovacaoAutomatica);
    setDuracao(novo.duracaoMeses);
  };

  const contrato: Contrato = {
    ...original,
    fim,
    diasAviso,
    renovacaoAutomatica: automatica,
    duracaoMeses: duracao,
  };
  const l = lerContrato(contrato, hoje);

  const urgente = l.situacao === "perdida" || l.situacao === "critico";
  const dias = Math.abs(l.diasAteLimite);
  const contagem = useContagem(dias);

  const inicioEscala =
    diferencaEmDias(contrato.inicio, somarMeses(l.fimCiclo, -duracao)) > 0
      ? somarMeses(l.fimCiclo, -duracao)
      : contrato.inicio;
  const total = Math.max(1, diferencaEmDias(inicioEscala, l.fimCiclo));
  const pct = (d: string) =>
    Math.min(100, Math.max(0, (diferencaEmDias(inicioEscala, d) / total) * 100));

  const pLimite = pct(l.limite);
  const pHoje = pct(hoje);

  return (
    <div className="motor">
      <div className="lista">
        <div className="lista-topo">Contratos ativos, 6</div>
        {CONTRATOS.map((c) => {
          const leitura = c.id === id ? l : lerContrato(c, hoje);
          const marcado = leitura.situacao === "perdida" || leitura.situacao === "critico";
          return (
            <button
              key={c.id}
              type="button"
              className={`linha-contrato${c.id === id ? " ativa" : ""}`}
              onClick={() => trocar(c)}
              aria-pressed={c.id === id}
            >
              <span className="linha-titulo">{c.titulo}</span>
              <span className="linha-meta">
                <span className={`pastilha${marcado ? " alerta" : ""}`}>
                  {ROTULO[leitura.situacao]}
                </span>
                {c.parte}
              </span>
            </button>
          );
        })}
      </div>

      <div className="ficha">
        <div className="ficha-topo">
          <div>
            <h3>{contrato.titulo}</h3>
            <div className="sub">
              {contrato.id} · {contrato.parte} · {contrato.filial}
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div className="codigo">Mensalidade</div>
            <div style={{ fontSize: "17px", fontWeight: 600, fontVariantNumeric: "tabular-nums" }}>
              {moeda(contrato.valorMensal)}
            </div>
          </div>
        </div>

        <div className="veredito">
          <div className="contador">
            <span className={`contador-numero${urgente ? " urgente" : ""}`}>{contagem}</span>
            <span className="contador-unidade">
              {l.diasAteLimite < 0 ? "dias desde que a janela fechou" : "dias até a data limite"}
            </span>
          </div>
          <p className={`veredito-texto${urgente ? " urgente" : ""}`}>
            {l.situacao === "perdida" ? (
              <>
                O aviso precisava sair até <b>{porExtenso(l.limite)}</b> e não saiu. O contrato
                renova sozinho em {curta(l.fimCiclo)}, segue até {curta(l.proximoFim as string)} e o
                próximo ponto de saída só volta em {curta(l.proximoLimite as string)}.
              </>
            ) : automatica ? (
              <>
                Para encerrar neste ciclo, o aviso tem que sair até{" "}
                <b>{porExtenso(l.limite)}</b>. Passou dessa data, o contrato renova sozinho até{" "}
                {curta(l.proximoFim as string)}.
              </>
            ) : l.diasAteLimite < 0 ? (
              <>
                Este contrato não renova sozinho e o prazo de aviso já passou. Ele se encerra em{" "}
                <b>{porExtenso(l.fimCiclo)}</b>, e sem um contrato novo o serviço para nesse dia.
              </>
            ) : (
              <>
                Este contrato não renova sozinho. Se ninguém decidir até{" "}
                <b>{porExtenso(l.limite)}</b>, ele acaba em {curta(l.fimCiclo)} e o serviço para
                junto.
              </>
            )}
            {l.ciclosJaRenovados > 0 && (
              <>
                {" "}
                Já renovou {l.ciclosJaRenovados}{" "}
                {l.ciclosJaRenovados === 1 ? "vez" : "vezes"} desde a assinatura, sem ninguém
                precisar assinar nada.
              </>
            )}
          </p>
        </div>

        <div className="regua">
          <div className="regua-trilho">
            <div className="regua-base" />
            <div
              className="regua-janela"
              style={{ left: `${pLimite}%`, width: `${Math.max(0, 100 - pLimite)}%` }}
            />
            <div className="regua-hoje" style={{ left: `${pHoje}%` }} />
            <div className="pino limite" style={{ left: `${pLimite}%` }} />
            <div className="pino" style={{ left: "100%" }} />
          </div>
          <div className="regua-rotulos">
            <span>Início do ciclo, {curta(inicioEscala)}</span>
            <span className="destaque">
              Data limite de rescisão, {curta(l.limite)}
            </span>
            <span>Fim do ciclo, {curta(l.fimCiclo)}</span>
          </div>
        </div>

        <div className="controles">
          <div className="campo">
            <label htmlFor="fim">Fim da vigência, {curta(fim)}</label>
            <input
              id="fim"
              type="date"
              value={fim}
              onChange={(e) => setFim(e.target.value || original.fim)}
            />
          </div>
          <div className="campo">
            <label htmlFor="aviso">Dias de aviso prévio</label>
            <select
              id="aviso"
              value={diasAviso}
              onChange={(e) => setDiasAviso(Number(e.target.value))}
            >
              {[15, 30, 45, 60, 90, 120].map((d) => (
                <option key={d} value={d}>
                  {d} dias
                </option>
              ))}
            </select>
          </div>
          <div className="campo">
            <label htmlFor="ciclo">Ciclo de renovação</label>
            <select id="ciclo" value={duracao} onChange={(e) => setDuracao(Number(e.target.value))}>
              {[6, 12, 24].map((d) => (
                <option key={d} value={d}>
                  {d} meses
                </option>
              ))}
            </select>
          </div>
          <div className="campo">
            <label htmlFor="auto">Renovação automática</label>
            <button
              id="auto"
              type="button"
              className="interruptor"
              onClick={() => setAutomatica((v) => !v)}
              aria-pressed={automatica}
            >
              <span className={`trilho${automatica ? " ligado" : ""}`}>
                <span />
              </span>
              {automatica ? "Sim" : "Não"}
            </button>
          </div>
        </div>

        <p className="dica">
          A data limite não fica guardada em lugar nenhum. Ela é o fim do ciclo em curso menos{" "}
          {diasAviso} dias de aviso prévio, calculada toda vez que alguém abre a tela. Mude o
          prazo, o ciclo ou a renovação aí em cima e ela se refaz na hora, junto com os avisos.
        </p>

        <div className="avisos">
          <div className="avisos-cabeca">Avisos por e-mail para este contrato</div>
          <div className="avisos-lista">
            {l.avisos.map((a) => (
              <div key={a.antecedencia} className={`aviso${a.enviado ? " disparado" : ""}`}>
                <div className="aviso-quando">
                  {a.antecedencia} dias antes, {curta(a.data)}
                </div>
                <div className="aviso-estado">
                  {a.enviado ? <Confere /> : <Espera />}
                  {a.enviado ? "Enviado ao gestor" : "Na fila"}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
