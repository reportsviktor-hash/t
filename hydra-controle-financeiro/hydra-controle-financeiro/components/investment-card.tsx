"use client";

import { useState } from "react";
import { Settings2, PiggyBank } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";
import { useFinance } from "@/lib/finance-context";

export function InvestmentCard({ totalReceita }: { totalReceita: number }) {
  const { investPercent, setInvestPercent } = useFinance();
  const [rascunho, setRascunho] = useState(investPercent);
  const [open, setOpen] = useState(false);

  const valorInvestir = (totalReceita * investPercent) / 100;

  function handleSave() {
    setInvestPercent(rascunho);
    setOpen(false);
  }

  return (
    <Card className="border-invest/20 bg-gradient-to-br from-violet-50 to-white">
      <CardHeader className="flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">Investir este mês</CardTitle>
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-invest/10">
            <PiggyBank className="h-4 w-4 text-invest" />
          </div>
          <Dialog open={open} onOpenChange={(o) => { setOpen(o); if (o) setRascunho(investPercent); }}>
            <DialogTrigger asChild>
              <button
                className="flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                aria-label="Ajustar percentual de investimento"
              >
                <Settings2 className="h-4 w-4" />
              </button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Percentual para investir</DialogTitle>
                <DialogDescription>
                  Defina quantos % da sua receita do mês devem ser reservados para investimento.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Percentual da receita</span>
                  <span className="font-display text-2xl font-semibold text-invest">{rascunho}%</span>
                </div>
                <Slider value={[rascunho]} max={50} step={1} onValueChange={(v) => setRascunho(v[0])} />
                <div className="rounded-lg bg-secondary p-3 text-sm">
                  <span className="text-muted-foreground">Valor estimado a investir: </span>
                  <span className="font-medium">{formatCurrency((totalReceita * rascunho) / 100)}</span>
                </div>
                <Button onClick={handleSave} className="w-full">Salvar</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        <p className="font-display text-2xl font-semibold text-invest">{formatCurrency(valorInvestir)}</p>
        <p className="mt-1 text-xs text-muted-foreground">{investPercent}% da receita do mês reservados automaticamente</p>
      </CardContent>
    </Card>
  );
}
