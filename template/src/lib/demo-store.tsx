import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import {
  demoAccounts,
  initialActivities,
  initialContributions,
  initialDeliveries,
  initialDoubts,
  initialMaterials,
  initialNotifications,
  initialRequests,
  initialTurmas,
  type Atividade,
  type Contribuicao,
  type DemoAccount,
  type Entrega,
  type Duvida,
  type Material,
  type Notificacao,
  type Solicitacao,
  type Turma,
} from "./demo-data";
import { applyDeliveryAttempt } from "./demo-rules";

interface PublishActivityInput {
  turmaId: string;
  titulo: string;
  instrucoes: string;
  dataPrazo: string;
  horario: string;
  tipo: "Individual" | "Em grupo";
  substitutaDe?: string;
}

interface DemoStore {
  user: DemoAccount | null;
  turmas: Turma[];
  materials: Material[];
  activities: Atividade[];
  deliveries: Entrega[];
  contributions: Contribuicao[];
  doubts: Duvida[];
  notifications: Notificacao[];
  requests: Solicitacao[];
  offline: boolean;
  selectedTurmaId: string;
  login: (account: DemoAccount) => void;
  logout: () => void;
  setSelectedTurmaId: (id: string) => void;
  setOffline: (value: boolean) => void;
  saveMaterial: (id: string) => void;
  submitDelivery: (activityId: string, fileName: string, shouldFail: boolean) => boolean;
  publishMaterial: (turmaId: string, titulo: string, arquivo: string) => void;
  publishActivity: (input: PublishActivityInput) => string;
  cancelActivity: (id: string) => void;
  addDoubt: (activityId: string, texto: string) => void;
  answerDoubt: (id: string, resposta: string) => void;
  addComment: (contributionId: string, texto: string) => void;
  requestAccess: (turmaId: string) => void;
  decideRequest: (id: string, decision: "Aprovada" | "Recusada") => void;
  markNotificationRead: (id: string) => void;
  resetDemo: () => void;
}

const DemoContext = createContext<DemoStore | null>(null);

function eventTime() {
  const now = new Date();
  const date = new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(now);
  const time = new Intl.DateTimeFormat("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(now).replace(":", "h");
  return `${date} às ${time}`;
}

function formatDeadline(date: string, time: string) {
  const [year, month, day] = date.split("-");
  if (!year || !month || !day) return date;
  const [hour = "23", minute = "59"] = time.split(":");
  return `${day}/${month}/${year} às ${hour}h${minute}`;
}

export function DemoProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<DemoAccount | null>(null);
  const [turmas, setTurmas] = useState<Turma[]>(initialTurmas);
  const [materials, setMaterials] = useState<Material[]>(initialMaterials);
  const [activities, setActivities] = useState<Atividade[]>(initialActivities);
  const [deliveries, setDeliveries] = useState<Entrega[]>(initialDeliveries);
  const [contributions, setContributions] = useState<Contribuicao[]>(initialContributions);
  const [doubts, setDoubts] = useState<Duvida[]>(initialDoubts);
  const [notifications, setNotifications] = useState<Notificacao[]>(initialNotifications);
  const [requests, setRequests] = useState<Solicitacao[]>(initialRequests);
  const [offline, setOffline] = useState(false);
  const [selectedTurmaId, setSelectedTurmaId] = useState("ihc-a-2026-2");

  const value = useMemo<DemoStore>(
    () => ({
      user,
      turmas,
      materials,
      activities,
      deliveries,
      contributions,
      doubts,
      notifications,
      requests,
      offline,
      selectedTurmaId,
      login: (account) => setUser(account),
      logout: () => {
        setUser(null);
        setOffline(false);
      },
      setSelectedTurmaId,
      setOffline,
      saveMaterial: (id) => {
        setMaterials((current) => current.map((item) => (item.id === id ? { ...item, saved: true } : item)));
      },
      submitDelivery: (activityId, fileName, shouldFail) => {
        const existing = deliveries.find(
          (item) => item.atividadeId === activityId && item.aluno === "Mariana Costa",
        );
        const delivery: Entrega = {
          id: existing?.id ?? `entrega-${Date.now()}`,
          atividadeId: activityId,
          aluno: "Mariana Costa",
          arquivo: fileName,
          recebidoEm: eventTime(),
          versao: (existing?.versao ?? 0) + 1,
        };
        setDeliveries((current) => applyDeliveryAttempt(current, delivery, shouldFail));
        return !shouldFail;
      },
      publishMaterial: (turmaId, titulo, arquivo) => {
        const id = `material-${Date.now()}`;
        setMaterials((current) => [
          ...current,
          {
            id,
            turmaId,
            titulo,
            arquivo,
            tamanho: "Arquivo de demonstração",
            paginas: 1,
            descricao: "Material publicado durante esta demonstração.",
            conteudo: ["Conteúdo do material publicado pelo professor nesta simulação."],
            saved: false,
          },
        ]);
        setNotifications((current) => [
          {
            id: `aviso-${Date.now()}`,
            turmaId,
            titulo: "Novo material publicado",
            texto: `${titulo} está disponível na turma.`,
            data: "Agora",
            destino: "material",
            destinoId: id,
            lida: false,
          },
          ...current,
        ]);
      },
      publishActivity: (input) => {
        const id = `atividade-${Date.now()}`;
        setActivities((current) => [
          ...current,
          {
            id,
            turmaId: input.turmaId,
            titulo: input.titulo,
            instrucoes: input.instrucoes,
            dataPrazo: input.dataPrazo,
            prazo: formatDeadline(input.dataPrazo, input.horario),
            status: "Aberta",
            tipo: input.tipo,
            ...(input.substitutaDe ? { substitutaDe: input.substitutaDe } : {}),
          },
        ]);
        setNotifications((current) => [
          {
            id: `aviso-${Date.now()}-atividade`,
            turmaId: input.turmaId,
            titulo: input.substitutaDe ? "Atividade substituta publicada" : "Nova atividade publicada",
            texto: `${input.titulo} está disponível na turma.`,
            data: "Agora",
            destino: "atividade",
            destinoId: id,
            lida: false,
          },
          ...current,
        ]);
        return id;
      },
      cancelActivity: (id) => {
        setActivities((current) =>
          current.map((item) => (item.id === id ? { ...item, status: "Cancelada" } : item)),
        );
      },
      addDoubt: (activityId, texto) => {
        setDoubts((current) => [
          ...current,
          {
            id: `duvida-${Date.now()}`,
            atividadeId: activityId,
            autor: user?.name ?? "Mariana Costa",
            texto,
          },
        ]);
      },
      answerDoubt: (id, resposta) => {
        setDoubts((current) => current.map((item) => (item.id === id ? { ...item, resposta } : item)));
      },
      addComment: (contributionId, texto) => {
        const comment = {
          id: `comentario-${Date.now()}`,
          autor: user?.name ?? "Mariana Costa",
          texto,
          horario: eventTime(),
        };
        setContributions((current) =>
          current.map((item) =>
            item.id === contributionId
              ? { ...item, comentarios: [...item.comentarios, comment] }
              : item,
          ),
        );
      },
      requestAccess: (turmaId) => {
        if (requests.some((item) => item.turmaId === turmaId && item.status === "Pendente")) return;
        setRequests((current) => [
          ...current,
          {
            id: `solicitacao-${Date.now()}`,
            turmaId,
            solicitante: "Mariana Costa",
            status: "Pendente",
            criadaEm: eventTime(),
          },
        ]);
        setTurmas((current) =>
          current.map((item) => (item.id === turmaId ? { ...item, access: "pendente" } : item)),
        );
      },
      decideRequest: (id, decision) => {
        const request = requests.find((item) => item.id === id);
        if (!request) return;
        setRequests((current) =>
          current.map((item) => (item.id === id ? { ...item, status: decision } : item)),
        );
        setTurmas((current) =>
          current.map((item) =>
            item.id === request.turmaId
              ? { ...item, access: decision === "Aprovada" ? "aprovada" : "recusada" }
              : item,
          ),
        );
      },
      markNotificationRead: (id) => {
        setNotifications((current) =>
          current.map((item) => (item.id === id ? { ...item, lida: true } : item)),
        );
      },
      resetDemo: () => {
        setTurmas(initialTurmas);
        setMaterials(initialMaterials);
        setActivities(initialActivities);
        setDeliveries(initialDeliveries);
        setContributions(initialContributions);
        setDoubts(initialDoubts);
        setNotifications(initialNotifications);
        setRequests(initialRequests);
        setOffline(false);
        setSelectedTurmaId("ihc-a-2026-2");
      },
    }),
    [
      user,
      turmas,
      materials,
      activities,
      deliveries,
      contributions,
      doubts,
      notifications,
      requests,
      offline,
      selectedTurmaId,
    ],
  );

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useDemo() {
  const context = useContext(DemoContext);
  if (!context) throw new Error("useDemo deve ser usado dentro de DemoProvider");
  return context;
}

export function getAccountByCredentials(email: string, password: string) {
  return demoAccounts.find(
    (account) => account.email.toLowerCase() === email.trim().toLowerCase() && account.password === password,
  );
}
