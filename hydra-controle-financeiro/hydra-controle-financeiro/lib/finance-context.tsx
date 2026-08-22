"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { Lancamento, Usuario } from "./types";
import { currentMonthKey } from "./utils";

interface StoredUser extends Usuario {
  senha: string;
}

interface FinanceContextValue {
  user: Usuario | null;
  loading: boolean;
  login: (email: string, senha: string) => { ok: boolean; erro?: string };
  cadastrar: (nome: string, email: string, senha: string) => { ok: boolean; erro?: string };
  logout: () => void;
  selectedMonth: string;
  setSelectedMonth: (month: string) => void;
  lancamentos: Lancamento[];
  addLancamento: (lancamento: Omit<Lancamento, "id">) => void;
  removeLancamento: (id: string) => void;
  investPercent: number;
  setInvestPercent: (value: number) => void;
}

const FinanceContext = createContext<FinanceContextValue | undefined>(undefined);

const USERS_KEY = "hydra:users";
const SESSION_KEY = "hydra:session";

function seedLancamentos(mes: string): Lancamento[] {
  return [
    {
      id: crypto.randomUUID(),
      tipo: "receita",
      subtipo: "principal",
      descricao: "Salário CLT",
      valor: 5200,
      categoria: "Salário",
      data: `${mes}-05`,
      mes,
      recorrente: true,
    },
    {
      id: crypto.randomUUID(),
      tipo: "receita",
      subtipo: "extra",
      descricao: "Projeto freelance",
      valor: 800,
      categoria: "Freelance",
      data: `${mes}-14`,
      mes,
      recorrente: false,
    },
    {
      id: crypto.randomUUID(),
      tipo: "despesa_fixa",
      descricao: "Aluguel",
      valor: 1800,
      categoria: "Aluguel",
      data: `${mes}-10`,
      mes,
      recorrente: true,
    },
    {
      id: crypto.randomUUID(),
      tipo: "despesa_fixa",
      descricao: "Internet + celular",
      valor: 180,
      categoria: "Internet/Telefone",
      data: `${mes}-15`,
      mes,
      recorrente: true,
    },
    {
      id: crypto.randomUUID(),
      tipo: "despesa_variavel",
      descricao: "Supermercado",
      valor: 620,
      categoria: "Alimentação",
      data: `${mes}-08`,
      mes,
      recorrente: false,
    },
    {
      id: crypto.randomUUID(),
      tipo: "despesa_variavel",
      descricao: "Cinema com amigos",
      valor: 95,
      categoria: "Lazer",
      data: `${mes}-20`,
      mes,
      recorrente: false,
    },
  ];
}

export function FinanceProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<Usuario | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedMonth, setSelectedMonth] = useState(currentMonthKey());
  const [lancamentos, setLancamentos] = useState<Lancamento[]>([]);
  const [investPercent, setInvestPercentState] = useState(10);

  useEffect(() => {
    const session = localStorage.getItem(SESSION_KEY);
    if (session) {
      const parsed: Usuario = JSON.parse(session);
      setUser(parsed);
      loadUserData(parsed.email);
    }
    setLoading(false);
  }, []);

  function loadUserData(email: string) {
    const lancKey = `hydra:${email}:lancamentos`;
    const percentKey = `hydra:${email}:investPercent`;
    const storedLanc = localStorage.getItem(lancKey);
    if (storedLanc) {
      setLancamentos(JSON.parse(storedLanc));
    } else {
      const seeded = seedLancamentos(currentMonthKey());
      localStorage.setItem(lancKey, JSON.stringify(seeded));
      setLancamentos(seeded);
    }
    const storedPercent = localStorage.getItem(percentKey);
    setInvestPercentState(storedPercent ? Number(storedPercent) : 10);
  }

  function persistLancamentos(email: string, novos: Lancamento[]) {
    localStorage.setItem(`hydra:${email}:lancamentos`, JSON.stringify(novos));
    setLancamentos(novos);
  }

  const login = useCallback((email: string, senha: string) => {
    const users: StoredUser[] = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
    const found = users.find((u) => u.email === email);
    if (!found) return { ok: false, erro: "Usuário não encontrado." };
    if (found.senha !== senha) return { ok: false, erro: "Senha incorreta." };
    const usuario = { nome: found.nome, email: found.email };
    localStorage.setItem(SESSION_KEY, JSON.stringify(usuario));
    setUser(usuario);
    loadUserData(usuario.email);
    return { ok: true };
  }, []);

  const cadastrar = useCallback((nome: string, email: string, senha: string) => {
    const users: StoredUser[] = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
    if (users.some((u) => u.email === email)) {
      return { ok: false, erro: "Já existe uma conta com este e-mail." };
    }
    const novosUsers = [...users, { nome, email, senha }];
    localStorage.setItem(USERS_KEY, JSON.stringify(novosUsers));
    const usuario = { nome, email };
    localStorage.setItem(SESSION_KEY, JSON.stringify(usuario));
    setUser(usuario);
    loadUserData(usuario.email);
    return { ok: true };
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(SESSION_KEY);
    setUser(null);
    setLancamentos([]);
  }, []);

  const addLancamento = useCallback(
    (lancamento: Omit<Lancamento, "id">) => {
      if (!user) return;
      const novo: Lancamento = { ...lancamento, id: crypto.randomUUID() };
      const lancKey = `hydra:${user.email}:lancamentos`;
      const atuais: Lancamento[] = JSON.parse(localStorage.getItem(lancKey) || "[]");
      persistLancamentos(user.email, [...atuais, novo]);
    },
    [user]
  );

  const removeLancamento = useCallback(
    (id: string) => {
      if (!user) return;
      const lancKey = `hydra:${user.email}:lancamentos`;
      const atuais: Lancamento[] = JSON.parse(localStorage.getItem(lancKey) || "[]");
      persistLancamentos(user.email, atuais.filter((l) => l.id !== id));
    },
    [user]
  );

  const setInvestPercent = useCallback(
    (value: number) => {
      if (!user) return;
      localStorage.setItem(`hydra:${user.email}:investPercent`, String(value));
      setInvestPercentState(value);
    },
    [user]
  );

  const value = useMemo(
    () => ({
      user,
      loading,
      login,
      cadastrar,
      logout,
      selectedMonth,
      setSelectedMonth,
      lancamentos: lancamentos.filter((l) => l.mes === selectedMonth),
      addLancamento,
      removeLancamento,
      investPercent,
      setInvestPercent,
    }),
    [user, loading, selectedMonth, lancamentos, addLancamento, removeLancamento, investPercent, setInvestPercent, login, cadastrar, logout]
  );

  return <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>;
}

export function useFinance() {
  const ctx = useContext(FinanceContext);
  if (!ctx) throw new Error("useFinance deve ser usado dentro de FinanceProvider");
  return ctx;
}
