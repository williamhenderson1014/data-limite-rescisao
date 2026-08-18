import { Contrato, somarDias } from "./prazos";

export const EMPRESA = {
  nome: "Grupo Aramar",
  filiais: ["Matriz, São Paulo", "Filial Campinas", "Centro de distribuição, Jundiaí"],
};

/**
 * Os contratos são descritos por distância até hoje, e não por datas fixas,
 * para que a página sempre mostre uma operação viva em vez de um retrato velho.
 */
type Molde = Omit<Contrato, "inicio" | "fim"> & {
  inicioEmDias: number;
  fimEmDias: number;
};

const MOLDES: Molde[] = [
  {
    id: "CT-014",
    titulo: "Locação do galpão logístico",
    parte: "Imobiliária Ponte Nova",
    categoria: "Imóvel",
    valorMensal: 14500,
    inicioEmDias: -1081,
    fimEmDias: 14,
    diasAviso: 90,
    renovacaoAutomatica: true,
    duracaoMeses: 12,
    reajuste: "IGP-M anual",
    multa: "3 aluguéis",
    filial: "Centro de distribuição, Jundiaí",
  },
  {
    id: "CT-022",
    titulo: "Plano de saúde coletivo",
    parte: "Vitalis Saúde",
    categoria: "Benefícios",
    valorMensal: 21300,
    inicioEmDias: -686,
    fimEmDias: 44,
    diasAviso: 30,
    renovacaoAutomatica: true,
    duracaoMeses: 12,
    reajuste: "Sinistralidade",
    multa: "Não prevista",
    filial: "Matriz, São Paulo",
  },
  {
    id: "CT-009",
    titulo: "Locação da frota comercial",
    parte: "Locavia Frotas",
    categoria: "Veículos",
    valorMensal: 9800,
    inicioEmDias: -625,
    fimEmDias: 105,
    diasAviso: 60,
    renovacaoAutomatica: true,
    duracaoMeses: 12,
    reajuste: "IPCA anual",
    multa: "2 mensalidades por veículo",
    filial: "Matriz, São Paulo",
  },
  {
    id: "CT-031",
    titulo: "Manutenção do sistema de climatização",
    parte: "Termoar Engenharia",
    categoria: "Serviços",
    valorMensal: 3400,
    inicioEmDias: -301,
    fimEmDias: 64,
    diasAviso: 30,
    renovacaoAutomatica: false,
    duracaoMeses: 12,
    reajuste: "Negociado a cada ciclo",
    multa: "Não prevista",
    filial: "Filial Campinas",
  },
  {
    id: "CT-002",
    titulo: "Licença do sistema de gestão",
    parte: "Alloy Sistemas",
    categoria: "Tecnologia",
    valorMensal: 5900,
    inicioEmDias: -594,
    fimEmDias: -229,
    diasAviso: 30,
    renovacaoAutomatica: true,
    duracaoMeses: 12,
    reajuste: "IPCA anual",
    multa: "Saldo do ciclo",
    filial: "Matriz, São Paulo",
  },
  {
    id: "CT-018",
    titulo: "Vigilância patrimonial",
    parte: "Sentinela Serviços",
    categoria: "Serviços",
    valorMensal: 12200,
    inicioEmDias: -535,
    fimEmDias: 195,
    diasAviso: 60,
    renovacaoAutomatica: true,
    duracaoMeses: 12,
    reajuste: "Convenção coletiva",
    multa: "1 mensalidade",
    filial: "Centro de distribuição, Jundiaí",
  },
];

export function contratosDe(hoje: string): Contrato[] {
  return MOLDES.map(({ inicioEmDias, fimEmDias, ...resto }) => ({
    ...resto,
    inicio: somarDias(hoje, inicioEmDias),
    fim: somarDias(hoje, fimEmDias),
  }));
}

export type Acompanhamento = {
  assunto: string;
  terceiro: string;
  comQuem: string;
  responsavel: string;
  protocolo?: string;
  atrasoEmDias: number;
};

export const ACOMPANHAMENTOS: Acompanhamento[] = [
  {
    assunto: "Retificação da guia de ICMS de julho",
    terceiro: "Contabilidade Vertice",
    comQuem: "Escritório contábil",
    responsavel: "Marina Duarte",
    protocolo: "VRT-4471",
    atrasoEmDias: 3,
  },
  {
    assunto: "Parecer sobre a cláusula de reajuste do galpão",
    terceiro: "Meireles Advogados",
    comQuem: "Dr. Henrique",
    responsavel: "Rafael Nunes",
    atrasoEmDias: 0,
  },
  {
    assunto: "Religação do medidor do galpão 2",
    terceiro: "Concessionária de energia",
    comQuem: "Protocolo aberto",
    responsavel: "Paulo Ribeiro",
    protocolo: "ENG-889210",
    atrasoEmDias: 0,
  },
];

export const AGUARDANDO = [
  { categoria: "Contabilidade", quantidade: 3 },
  { categoria: "Jurídico", quantidade: 2 },
  { categoria: "Concessionárias", quantidade: 1 },
];

export const PROXIMOS = [
  { titulo: "Garantia do compressor PAT-114", detalhe: "Vence sem cobertura de peças", emDias: 22 },
  { titulo: "Renovação da apólice de frota", detalhe: "Vistoria exigida antes do aceite", emDias: 27 },
  { titulo: "Laudo do sistema de incêndio", detalhe: "Renovação anual do AVCB", emDias: 41 },
];

export const ATIVO = {
  codigo: "PAT-114",
  nome: "Compressor parafuso 40HP",
  categoria: "Máquinas",
  local: "Centro de distribuição, Jundiaí",
  responsavel: "Paulo Ribeiro",
  garantiaEmDias: 22,
  nota: "NF 44.218",
};

export const CUSTODIA = [
  { de: "Almoxarifado", para: "Paulo Ribeiro", emDias: -158, hora: "08h41", por: "Marina Duarte" },
  { de: "Paulo Ribeiro", para: "Manutenção Termoar", emDias: -82, hora: "14h02", por: "Paulo Ribeiro" },
  { de: "Manutenção Termoar", para: "Paulo Ribeiro", emDias: -72, hora: "09h20", por: "Paulo Ribeiro" },
];
