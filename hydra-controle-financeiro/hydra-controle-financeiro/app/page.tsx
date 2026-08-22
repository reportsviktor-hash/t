"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useFinance } from "@/lib/finance-context";

export default function Home() {
  const router = useRouter();
  const { user, loading } = useFinance();

  useEffect(() => {
    if (loading) return;
    router.replace(user ? "/visao-geral" : "/login");
  }, [user, loading, router]);

  return null;
}
