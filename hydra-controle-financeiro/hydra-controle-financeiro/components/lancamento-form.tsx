"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CATEGORIAS } from "@/lib/mock-data";
import { SubtipoReceita, TipoLancamento } from "@/lib/types";
import { useFinance } from "@/lib/finance-context";

const DATE_LABEL: Record<string, string> = {
  receita_principal: "Dia de recebimento (repete todo mês)",
  receita_extra: "Data de recebimento",
  despesa_fixa: "Dia de vencimento (repete todo mês)",
  despesa_variavel: "Data do gasto",
};

export function LancamentoForm({ tipo }: { tipo: TipoLancamento }) {
  const { selectedMonth, addLancamento } = useFinance();
  const categorias = CATEGORIAS[tipo];

  const [subtipo, setSubtipo] = useState<SubtipoReceita>("principal");
  const [descricao, setDescricao] = useState("");
  const [valor, setValor] = useState("");
  const [categoria, setCategoria] = useState(categorias[0]?.nome ?? "");
  const [dia, setDia] = useState("");

  const chaveLabel = tipo === "receita" ? `receita_${subtipo}` : tipo;
  const recorrente = tipo === "despesa_fixa" || (tipo === "receita" && subtipo === "principal");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!descricao || !valor || !dia || !categoria) return;

    addLancamento({
      tipo,
      subtipo: tipo === "receita" ? subtipo : undefined,
      descricao,
      valor: Number(valor),
      categoria,
      data: `${selectedMonth}-${dia.padStart(2, "0")}`,
      mes: selectedMonth,
      recorrente,
    });

    setDescricao("");
    setValor("");
    setDia("");
    setCategoria(categorias[0]?.nome ?? "");
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Novo registro</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tipo === "receita" && (
            <div className="space-y-1.5">
              <Label>Tipo de receita</Label>
              <Select value={subtipo} onValueChange={(v) => setSubtipo(v as SubtipoReceita)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="principal">Principal</SelectItem>
                  <SelectItem value="extra">Extra</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}

          <div className="space-y-1.5">
            <Label>{DATE_LABEL[chaveLabel]}</Label>
            <Input
              type="number"
              min={1}
              max={31}
              placeholder="Dia (1-31)"
              value={dia}
              onChange={(e) => setDia(e.target.value)}
            />
          </div>

          <div className="space-y-1.5">
            <Label>Descrição</Label>
            <Input placeholder="Ex: Salário, Aluguel, Mercado..." value={descricao} onChange={(e) => setDescricao(e.target.value)} />
          </div>

          <div className="space-y-1.5">
            <Label>Valor</Label>
            <Input
              type="number"
              step="0.01"
              min={0}
              placeholder="R$ 0,00"
              value={valor}
              onChange={(e) => setValor(e.target.value)}
            />
          </div>

          <div className="space-y-1.5">
            <Label>Categoria</Label>
            <Select value={categoria} onValueChange={setCategoria}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {categorias.map((cat) => (
                  <SelectItem key={cat.nome} value={cat.nome}>{cat.nome}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-end">
            <Button type="submit" className="w-full gap-2">
              <Plus className="h-4 w-4" />
              Adicionar
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
