"use client";

import { TrendingUp, TrendingDown } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { InvestmentCard } from "@/components/investment-card";
import { useFinance } from "@/lib/finance-context";
import { formatCurrency, monthLabel } from "@/lib/utils";

export default function VisaoGeralPage() {
  const { lancamentos, selectedMonth } = useFinance();

  const totalReceita = lancamentos.filter((l) => l.tipo === "receita").reduce((acc, l) => acc + l.valor, 0);
  const totalDespesaFixa = lancamentos.filter((l) => l.tipo === "despesa_fixa").reduce((acc, l) => acc + l.valor, 0);
  const totalDespesaVariavel = lancamentos.filter((l) => l.tipo === "despesa_variavel").reduce((acc, l) => acc + l.valor, 0);
  const totalDespesas = totalDespesaFixa + totalDespesaVariavel;
  const saldo = totalReceita - totalDespesas;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-2xl font-semibold">Visão Geral</h1>
        <p className="text-sm text-muted-foreground capitalize">{monthLabel(selectedMonth)}</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <Card>
          <CardHeader className="flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Receita do mês</CardTitle>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-income/10">
              <TrendingUp className="h-4 w-4 text-income" />
            </div>
          </CardHeader>
          <CardContent>
            <p className="font-display text-2xl font-semibold text-income">{formatCurrency(totalReceita)}</p>
            <p className="mt-1 text-xs text-muted-foreground">Total de entradas registradas</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Despesas do mês</CardTitle>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-variableExpense/10">
              <TrendingDown className="h-4 w-4 text-variableExpense" />
            </div>
          </CardHeader>
          <CardContent>
            <p className="font-display text-2xl font-semibold text-variableExpense">{formatCurrency(totalDespesas)}</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Fixas: {formatCurrency(totalDespesaFixa)} · Variáveis: {formatCurrency(totalDespesaVariavel)}
            </p>
          </CardContent>
        </Card>

        <InvestmentCard totalReceita={totalReceita} />
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Saldo do mês</CardTitle>
        </CardHeader>
        <CardContent>
          <p className={`font-display text-3xl font-semibold ${saldo >= 0 ? "text-income" : "text-destructive"}`}>
            {formatCurrency(saldo)}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">Receitas menos despesas fixas e variáveis do mês.</p>
        </CardContent>
      </Card>
    </div>
  );
}
