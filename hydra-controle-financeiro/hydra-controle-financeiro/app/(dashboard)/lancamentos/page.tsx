"use client";

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { LancamentoForm } from "@/components/lancamento-form";
import { LancamentoTable } from "@/components/lancamento-table";
import { CategoryPieChart } from "@/components/category-pie-chart";
import { TIPO_LABEL } from "@/lib/mock-data";
import { TipoLancamento } from "@/lib/types";
import { useFinance } from "@/lib/finance-context";
import { monthLabel } from "@/lib/utils";

const TIPOS: TipoLancamento[] = ["receita", "despesa_fixa", "despesa_variavel"];

export default function LancamentosPage() {
  const { lancamentos, selectedMonth } = useFinance();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-semibold">Lançamentos</h1>
        <p className="text-sm text-muted-foreground capitalize">{monthLabel(selectedMonth)}</p>
      </div>

      <Tabs defaultValue="receita">
        <div className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
          <TabsList className="w-max">
            {TIPOS.map((tipo) => (
              <TabsTrigger key={tipo} value={tipo}>{TIPO_LABEL[tipo]}</TabsTrigger>
            ))}
          </TabsList>
        </div>

        {TIPOS.map((tipo) => {
          const itens = lancamentos.filter((l) => l.tipo === tipo);
          return (
            <TabsContent key={tipo} value={tipo} className="space-y-4">
              <LancamentoForm tipo={tipo} />

              <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
                <Card className="xl:col-span-2">
                  <CardHeader>
                    <CardTitle className="text-base">Registros de {TIPO_LABEL[tipo].toLowerCase()}</CardTitle>
                    <CardDescription>{itens.length} lançamento(s) neste mês</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <LancamentoTable lancamentos={itens} />
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Por categoria</CardTitle>
                    <CardDescription>Distribuição do mês</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <CategoryPieChart tipo={tipo} lancamentos={itens} />
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          );
        })}
      </Tabs>
    </div>
  );
}
