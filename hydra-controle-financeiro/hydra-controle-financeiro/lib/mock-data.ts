import { Categoria, TipoLancamento } from "./types";

export const CATEGORIAS: Record<TipoLancamento, Categoria[]> = {
  receita: [
    { nome: "Salário", cor: "#059669" },
    { nome: "Freelance", cor: "#10B981" },
    { nome: "Investimentos", cor: "#34D399" },
    { nome: "Outros", cor: "#6EE7B7" },
  ],
  despesa_fixa: [
    { nome: "Aluguel", cor: "#D97706" },
    { nome: "Condomínio", cor: "#F59E0B" },
    { nome: "Internet/Telefone", cor: "#FBBF24" },
    { nome: "Assinaturas", cor: "#FCD34D" },
    { nome: "Educação", cor: "#B45309" },
    { nome: "Saúde", cor: "#92400E" },
    { nome: "Outros", cor: "#FDE68A" },
  ],
  despesa_variavel: [
    { nome: "Alimentação", cor: "#E11D48" },
    { nome: "Transporte", cor: "#F43F5E" },
    { nome: "Lazer", cor: "#FB7185" },
    { nome: "Compras", cor: "#BE123C" },
    { nome: "Saúde", cor: "#9F1239" },
    { nome: "Outros", cor: "#FDA4AF" },
  ],
};

export const TIPO_LABEL: Record<TipoLancamento, string> = {
  receita: "Receita",
  despesa_fixa: "Despesa Fixa",
  despesa_variavel: "Despesa Variável",
};
