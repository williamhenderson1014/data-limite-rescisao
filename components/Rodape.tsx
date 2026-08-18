import { Sentinela } from "./Icones";

export default function Rodape() {
  return (
    <footer className="rodape">
      <div className="envelope">
        <div className="rodape-linha">
          <div>
            <div className="marca">
              <Sentinela tamanho={22} />
              <span className="marca-nome">Vigília</span>
            </div>
            <p className="sobre">
              O que a operação não pode esquecer fica registrado com uma data de retorno, e o
              aviso sai antes de a data virar prejuízo.
            </p>
          </div>
          <div className="rodape-colunas">
            <div className="rodape-coluna">
              <h4>Produto</h4>
              <ul>
                <li>Acompanhamentos</li>
                <li>Contratos e datas críticas</li>
                <li>Patrimônio e custódia</li>
                <li>Avisos por e-mail</li>
              </ul>
            </div>
            <div className="rodape-coluna">
              <h4>Empresa</h4>
              <ul>
                <li>Sobre</li>
                <li>Segurança</li>
                <li>Contato</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="rodape-fim">
          <span>Vigília, 2026. Todos os direitos reservados.</span>
          <span>
            Empresas, contratos, valores e datas desta página são fictícios, montados só para
            mostrar o cálculo funcionando. Nenhum número aqui é orçamento.
          </span>
        </div>
      </div>
    </footer>
  );
}
