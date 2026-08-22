"use client";

import { Trash2, Repeat } from "lucide-react";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Lancamento } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";
import { useFinance } from "@/lib/finance-context";

export function LancamentoTable({ lancamentos }: { lancamentos: Lancamento[] }) {
  const { removeLancamento } = useFinance();

  if (lancamentos.length === 0) {
    return (
      <div className="flex h-40 items-center justify-center rounded-lg border border-dashed border-border text-sm text-muted-foreground">
        Nenhum lançamento cadastrado neste mês.
      </div>
    );
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Data</TableHead>
          <TableHead>Descrição</TableHead>
          <TableHead>Categoria</TableHead>
          <TableHead className="text-right">Valor</TableHead>
          <TableHead className="w-10" />
        </TableRow>
      </TableHeader>
      <TableBody>
        {lancamentos
          .slice()
          .sort((a, b) => a.data.localeCompare(b.data))
          .map((l) => (
            <TableRow key={l.id}>
              <TableCell className="whitespace-nowrap text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  {new Date(l.data + "T00:00:00").toLocaleDateString("pt-BR", { day: "2-digit", month: "short" })}
                  {l.recorrente && <Repeat className="h-3 w-3 text-primary" />}
                </div>
              </TableCell>
              <TableCell className="font-medium">
                {l.descricao}
                {l.subtipo && (
                  <Badge variant="secondary" className="ml-2 align-middle text-[10px] capitalize">
                    {l.subtipo}
                  </Badge>
                )}
              </TableCell>
              <TableCell className="text-muted-foreground">{l.categoria}</TableCell>
              <TableCell className="text-right font-medium">{formatCurrency(l.valor)}</TableCell>
              <TableCell>
                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => removeLancamento(l.id)}>
                  <Trash2 className="h-4 w-4 text-muted-foreground hover:text-destructive" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
      </TableBody>
    </Table>
  );
}
