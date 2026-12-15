import React, { useEffect, useState } from "react";
import { api, type Session } from "./api";
import {
  Badge,
  Button,
  Caption,
  Card,
  EmptyState,
  Heading,
  Info,
  Notice,
  useTask,
} from "./ui";

type Registration = {
  id: number;
  name: string;
  email: string;
  enrollment: string;
};
type Decision = "student" | "teacher" | "refuse";

export function Registrations({ session }: { session: Session }) {
  const [items, setItems] = useState<Registration[]>();
  const [message, setMessage] = useState("");
  const { run, busy, status } = useTask();

  useEffect(() => {
    run(async () => setItems(await api("/registrations", session)));
  }, [session]); // eslint-disable-line react-hooks/exhaustive-deps

  function review(item: Registration, decision: Decision) {
    run(async () => {
      setMessage("");
      await api("/registrations/" + item.id, session, { decision });
      setItems((entries) => entries?.filter((entry) => entry.id !== item.id));
      setMessage(
        decision === "refuse"
          ? "Cadastro recusado."
          : "Cadastro aprovado. A senha inicial foi enviada por e-mail.",
      );
    });
  }

  return (
    <>
      <Heading>Cadastros pendentes</Heading>
      <Button
        light
        title="Atualizar"
        disabled={busy}
        onPress={() =>
          run(async () => setItems(await api("/registrations", session)))
        }
      />
      {status}
      {!!message && <Notice tone="success">{message}</Notice>}
      {!busy && !status && items?.length === 0 && (
        <EmptyState>Nenhum cadastro pendente.</EmptyState>
      )}
      {items?.map((item) => (
        <Card key={item.id}>
          <Badge tone="warning">Pendente</Badge>
          <Heading>{item.name}</Heading>
          <Info>{item.email}</Info>
          <Caption>Matrícula {item.enrollment}</Caption>
          <Button
            light
            title="Aprovar como aluno"
            disabled={busy}
            onPress={() => review(item, "student")}
          />
          <Button
            light
            title="Aprovar como professor"
            disabled={busy}
            onPress={() => review(item, "teacher")}
          />
          <Button
            destructive
            title="Recusar cadastro"
            disabled={busy}
            onPress={() => review(item, "refuse")}
          />
        </Card>
      ))}
    </>
  );
}
