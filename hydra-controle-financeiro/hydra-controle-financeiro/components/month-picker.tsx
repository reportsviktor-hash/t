"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { monthLabel } from "@/lib/utils";
import { useFinance } from "@/lib/finance-context";

export function MonthPicker() {
  const { selectedMonth, setSelectedMonth } = useFinance();

  function shiftMonth(delta: number) {
    const [year, month] = selectedMonth.split("-").map(Number);
    const date = new Date(year, month - 1 + delta, 1);
    setSelectedMonth(`${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`);
  }

  return (
    <div className="flex items-center gap-1 rounded-full border border-border bg-card p-1 shadow-sm">
      <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full" onClick={() => shiftMonth(-1)}>
        <ChevronLeft className="h-4 w-4" />
      </Button>
      <span className="min-w-[150px] text-center text-sm font-medium capitalize">
        {monthLabel(selectedMonth)}
      </span>
      <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full" onClick={() => shiftMonth(1)}>
        <ChevronRight className="h-4 w-4" />
      </Button>
    </div>
  );
}
