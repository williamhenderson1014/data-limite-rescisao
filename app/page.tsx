import Revelar from "@/components/Revelar";
import PainelAtencao from "@/components/PainelAtencao";
import MotorRescisao from "@/components/MotorRescisao";
import Modulos from "@/components/Modulos";
import Custodia from "@/components/Custodia";
import { Sino } from "@/components/Icones";
import { hojeNoBrasil } from "@/lib/prazos";

const SUSTENTACAO = [
  {
    titulo: "Um aviso por regra, uma vez só",
    texto:
      "Cada disparo fica marcado por item, regra e data. A rotina pode rodar de novo depois de uma queda que ninguém recebe o mesmo e-mail duas vezes, e aviso repetido é o caminho mais curto para a caixa de spam.",
  },
  {
    titulo: "Fuso da empresa, não do servidor",
    texto:
      "Trinta dias antes é trinta dias antes no relógio de quem vai receber. A data é resolvida no fuso da empresa antes de virar e-mail, senão o aviso de segunda de manhã chega no domingo à noite.",
  },
  {
    titulo: "Cada empresa enxerga só o que é dela",
    texto:
      "O isolamento vale por empresa e por filial, e vale igual para o anexo guardado e para a linha do banco. Não é uma tela escondida, é uma regra que o banco aplica em toda consulta.",
  },
];

export const dynamic = "force-dynamic";

export default function Pagina() {
  const hoje = hojeNoBrasil();

  return (
    <>
      <section className="abertura" id="topo">
        <div className="envelope abertura-grade">
          <Revelar>
            <span className="etiqueta">Guardião operacional para PMEs</span>
            <h1>O prazo que custa caro vem antes do vencimento.</h1>
            <p className="chamada">
              Vigília guarda o que a operação não pode esquecer. O retorno que o contador
              prometeu, a janela de rescisão que fecha meses antes do fim do contrato, a garantia
              que vence parada no depósito. Você diz quando olhar de novo, e o aviso sai antes de
              a data virar prejuízo.
            </p>
            <div className="abertura-acoes">
              <a className="botao botao-cheio" href="#rescisao">
                Ver a data limite sendo calculada
              </a>
              <a className="botao botao-vazio" href="#modulos">
                Os três módulos
              </a>
            </div>
          </Revelar>
          <Revelar atraso={140}>
            <PainelAtencao hoje={hoje} />
          </Revelar>
        </div>
      </section>

      <section className="secao secao-neve" id="rescisao">
        <div className="envelope">
          <Revelar>
            <div className="secao-cabeca">
              <h2>A data limite de rescisão não é um campo. É uma conta que anda sozinha.</h2>
              <p>
                Contrato que termina em 31 de dezembro com 30 dias de aviso prévio tem o risco
                real em 1 de dezembro. Só que, com renovação automática, essa data pula um ano
                para a frente toda vez que o ciclo vira, e quem digitou a data no cadastro fica
                olhando para um número velho. Aqui ela é calculada na hora. Troque o prazo, o
                ciclo ou a renovação e veja os avisos se refazerem junto.
              </p>
            </div>
          </Revelar>
          <Revelar atraso={90}>
            <MotorRescisao hoje={hoje} />
          </Revelar>
        </div>
      </section>

      <section className="secao" id="modulos">
        <div className="envelope">
          <Revelar>
            <div className="secao-cabeca">
              <h2>Três módulos, um hábito só</h2>
              <p>
                Cadastrei algo importante, defini quando olhar de novo, o sistema me avisa antes
                de virar prejuízo. Os três módulos são o mesmo gesto aplicado a coisas
                diferentes, e é por isso que a tela inicial consegue juntar tudo em uma pergunta
                só.
              </p>
            </div>
          </Revelar>
          <Revelar atraso={90}>
            <Modulos />
          </Revelar>
        </div>
      </section>

      <section className="secao secao-neve" id="patrimonio">
        <div className="envelope">
          <Revelar>
            <div className="secao-cabeca">
              <h2>Quem está com o quê, e desde quando</h2>
              <p>
                A etiqueta no equipamento abre a ficha pela câmera do celular, sem aplicativo
                para instalar. A transferência de posse grava quem entregou, quem recebeu e a
                hora, e esse histórico não se apaga, porque o dia em que faltar alguma coisa é
                exatamente o dia em que ele vai ser lido.
              </p>
            </div>
          </Revelar>
          <Revelar atraso={90}>
            <Custodia hoje={hoje} />
          </Revelar>
        </div>
      </section>

      <section className="secao">
        <div className="envelope">
          <Revelar>
            <div className="secao-cabeca">
              <span className="etiqueta">
                <Sino tamanho={15} />
                Motor de avisos
              </span>
              <h2>O aviso não depende de alguém abrir o sistema</h2>
              <p>
                Uma rotina diária lê as datas e manda o e-mail. Parece a parte simples e é a que
                derruba a confiança mais rápido, porque aviso repetido vira spam e aviso na hora
                errada some no meio da caixa de entrada.
              </p>
            </div>
          </Revelar>
          <Revelar atraso={90}>
            <div className="modulos">
              {SUSTENTACAO.map((s) => (
                <div className="modulo" key={s.titulo}>
                  <h3>{s.titulo}</h3>
                  <p>{s.texto}</p>
                </div>
              ))}
            </div>
          </Revelar>
        </div>
      </section>
    </>
  );
}
