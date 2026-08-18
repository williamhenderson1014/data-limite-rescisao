export function hojeNoBrasil(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Sao_Paulo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

export function diaDaSemana(iso: string): string {
  const [a, m, d] = iso.split("-").map(Number);
  const nomes = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];
  return nomes[new Date(Date.UTC(a, m - 1, d)).getUTCDay()];
}

const MESES = [
  "janeiro",
  "fevereiro",
  "março",
  "abril",
  "maio",
  "junho",
  "julho",
  "agosto",
  "setembro",
  "outubro",
  "novembro",
  "dezembro",
];

function partes(iso: string): [number, number, number] {
  const [a, m, d] = iso.split("-").map(Number);
  return [a, m, d];
}

function serial(iso: string): number {
  const [a, m, d] = partes(iso);
  return Math.floor(Date.UTC(a, m - 1, d) / 86400000);
}

function daSerial(n: number): string {
  const dt = new Date(n * 86400000);
  const a = dt.getUTCFullYear();
  const m = String(dt.getUTCMonth() + 1).padStart(2, "0");
  const d = String(dt.getUTCDate()).padStart(2, "0");
  return `${a}-${m}-${d}`;
}

export function somarDias(iso: string, dias: number): string {
  return daSerial(serial(iso) + dias);
}

export function somarMeses(iso: string, meses: number): string {
  const [a, m, d] = partes(iso);
  const total = (a * 12 + (m - 1)) + meses;
  const novoAno = Math.floor(total / 12);
  const novoMes = total % 12;
  const ultimoDia = new Date(Date.UTC(novoAno, novoMes + 1, 0)).getUTCDate();
  const dia = Math.min(d, ultimoDia);
  return `${novoAno}-${String(novoMes + 1).padStart(2, "0")}-${String(dia).padStart(2, "0")}`;
}

export function diferencaEmDias(de: string, ate: string): number {
  return serial(ate) - serial(de);
}

export function porExtenso(iso: string): string {
  const [a, m, d] = partes(iso);
  return `${d} de ${MESES[m - 1]} de ${a}`;
}

export function curta(iso: string): string {
  const [a, m, d] = partes(iso);
  return `${String(d).padStart(2, "0")}/${String(m).padStart(2, "0")}/${a}`;
}

export function mesCurto(iso: string): string {
  const [, m, d] = partes(iso);
  return `${String(d).padStart(2, "0")} ${MESES[m - 1].slice(0, 3)}`;
}

export type Contrato = {
  id: string;
  titulo: string;
  parte: string;
  categoria: string;
  valorMensal: number;
  inicio: string;
  fim: string;
  diasAviso: number;
  renovacaoAutomatica: boolean;
  duracaoMeses: number;
  reajuste: string;
  multa: string;
  filial: string;
};

export type Situacao = "perdida" | "critico" | "atencao" | "tranquilo" | "sem_renovacao";

export type Leitura = {
  fimCiclo: string;
  limite: string;
  diasAteLimite: number;
  ciclosJaRenovados: number;
  proximoFim: string | null;
  proximoLimite: string | null;
  situacao: Situacao;
  avisos: { antecedencia: number; data: string; enviado: boolean }[];
  janelaAbertaEm: string;
};

/**
 * A data limite de rescisão não é um campo, é uma leitura.
 * Ela depende do ciclo de vigência em curso, e com renovação automática
 * esse ciclo avança sozinho enquanto ninguém olha.
 */
export function lerContrato(c: Contrato, hoje: string): Leitura {
  let fimCiclo = c.fim;
  let ciclosJaRenovados = 0;

  if (c.renovacaoAutomatica) {
    let guarda = 0;
    while (diferencaEmDias(hoje, fimCiclo) < 0 && guarda < 200) {
      fimCiclo = somarMeses(fimCiclo, c.duracaoMeses);
      ciclosJaRenovados += 1;
      guarda += 1;
    }
  }

  const limite = somarDias(fimCiclo, -c.diasAviso);
  const diasAteLimite = diferencaEmDias(hoje, limite);

  const proximoFim = c.renovacaoAutomatica ? somarMeses(fimCiclo, c.duracaoMeses) : null;
  const proximoLimite = proximoFim ? somarDias(proximoFim, -c.diasAviso) : null;

  let situacao: Situacao;
  if (diasAteLimite < 0) {
    situacao = c.renovacaoAutomatica ? "perdida" : "sem_renovacao";
  } else if (diasAteLimite <= 15) {
    situacao = "critico";
  } else if (diasAteLimite <= 60) {
    situacao = "atencao";
  } else {
    situacao = "tranquilo";
  }

  const avisos = [60, 30, 15].map((antecedencia) => {
    const data = somarDias(limite, -antecedencia);
    return { antecedencia, data, enviado: diferencaEmDias(data, hoje) >= 0 };
  });

  return {
    fimCiclo,
    limite,
    diasAteLimite,
    ciclosJaRenovados,
    proximoFim,
    proximoLimite,
    situacao,
    avisos,
    janelaAbertaEm: somarDias(limite, -180),
  };
}

export const ROTULO: Record<Situacao, string> = {
  perdida: "Janela fechada",
  critico: "Ação nesta quinzena",
  atencao: "No radar",
  tranquilo: "Sob controle",
  sem_renovacao: "Não renova sozinho",
};

export function moeda(v: number): string {
  return v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
}
