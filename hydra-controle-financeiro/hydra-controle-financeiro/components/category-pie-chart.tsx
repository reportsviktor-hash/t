"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";
import { Lancamento, TipoLancamento } from "@/lib/types";
import { CATEGORIAS } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";

export function CategoryPieChart({ tipo, lancamentos }: { tipo: TipoLancamento; lancamentos: Lancamento[] }) {
  const categorias = CATEGORIAS[tipo];
  const data = categorias
    .map((cat) => ({
      nome: cat.nome,
      cor: cat.cor,
      valor: lancamentos.filter((l) => l.categoria === cat.nome).reduce((acc, l) => acc + l.valor, 0),
    }))
    .filter((item) => item.valor > 0);

  const total = data.reduce((acc, item) => acc + item.valor, 0);

  if (data.length === 0) {
    return (
      <div className="flex h-full min-h-[280px] flex-col items-center justify-center text-center text-sm text-muted-foreground">
        <p>Nenhum lançamento neste mês ainda.</p>
        <p>Adicione um registro para ver a distribuição por categoria.</p>
      </div>
    );
  }

  return (
    <div>
      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie data={data} dataKey="valor" nameKey="nome" innerRadius={55} outerRadius={85} paddingAngle={2}>
            {data.map((entry) => (
              <Cell key={entry.nome} fill={entry.cor} stroke="transparent" />
            ))}
          </Pie>
          <Tooltip formatter={(value: number) => formatCurrency(value)} />
        </PieChart>
      </ResponsiveContainer>
      <div className="mt-2 space-y-2">
        {data.map((item) => (
          <div key={item.nome} className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.cor }} />
              <span className="text-muted-foreground">{item.nome}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-medium">{formatCurrency(item.valor)}</span>
              <span className="w-10 text-right text-xs text-muted-foreground">
                {total > 0 ? Math.round((item.valor / total) * 100) : 0}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
