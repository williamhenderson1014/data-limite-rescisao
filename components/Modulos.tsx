import { Relogio, Documento, Etiqueta } from "./Icones";

const MODULOS = [
  {
    icone: <Relogio tamanho={19} />,
    titulo: "Acompanhamentos com terceiros",
    texto:
      "O que está na mão do contador, do advogado ou da concessionária sai do WhatsApp e passa a ter uma data de retorno. Chegou a data, volta a aparecer.",
    itens: [
      "Assunto, terceiro, responsável interno e com quem está",
      "Cobrei hoje e ele pediu três dias, nova data em um toque",
      "Linha do tempo cronológica, sem quadro e sem subtarefa",
    ],
  },
  {
    icone: <Documento tamanho={19} />,
    titulo: "Contratos e datas críticas",
    texto:
      "O vencimento é a data que todo mundo anota. A que custa dinheiro é a do aviso prévio, e ela muda de lugar a cada renovação.",
    itens: [
      "Data limite de rescisão calculada, nunca digitada",
      "Reajuste, multa e cláusula de rescisão no mesmo lugar do PDF",
      "Avisos com 60, 30 e 15 dias de antecedência",
    ],
  },
  {
    icone: <Etiqueta tamanho={19} />,
    titulo: "Patrimônio, custódia e garantias",
    texto:
      "Máquina, ar-condicionado, notebook e ferramenta com etiqueta, responsável e garantia. Quem está com o quê deixa de ser assunto de memória.",
    itens: [
      "Etiqueta com código, a câmera do celular abre a ficha",
      "Transferência de posse com histórico que não se apaga",
      "Garantia avisa antes de vencer, não depois de quebrar",
    ],
  },
];

export default function Modulos() {
  return (
    <div className="modulos">
      {MODULOS.map((m) => (
        <div className="modulo" key={m.titulo}>
          <div className="modulo-icone">{m.icone}</div>
          <h3>{m.titulo}</h3>
          <p>{m.texto}</p>
          <ul>
            {m.itens.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
