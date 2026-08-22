export type TipoLancamento = "receita" | "despesa_fixa" | "despesa_variavel";

export type SubtipoReceita = "principal" | "extra";

export interface Categoria {
  nome: string;
  cor: string;
}

export interface Lancamento {
  id: string;
  tipo: TipoLancamento;
  subtipo?: SubtipoReceita;
  descricao: string;
  valor: number;
  categoria: string;
  data: string; // ISO date, dia de referência (recebimento, vencimento ou gasto)
  mes: string; // "YYYY-MM"
  recorrente: boolean;
}

export interface Usuario {
  nome: string;
  email: string;
}
