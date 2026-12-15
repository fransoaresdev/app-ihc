import React, { useState } from "react";
import { api } from "./api";
import { Button, Input, Notice, useTask } from "./ui";

export function Register({ back }: { back: () => void }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [enrollment, setEnrollment] = useState("");
  const [sent, setSent] = useState(false);
  const { run, status, busy } = useTask({ inlineBusy: true });

  return (
    <>
      {sent ? (
        <Notice tone="success">
          Cadastro efetuado com sucesso. Após a aprovação do administrador, você
          receberá por e-mail a confirmação de ativação e a senha inicial.
        </Notice>
      ) : (
        <>
          <Input
            label="Nome completo"
            autoComplete="name"
            maxLength={90}
            value={name}
            onChangeText={setName}
            editable={!busy}
          />
          <EmailInput email={email} change={setEmail} busy={busy} />
          <Input
            label="Matrícula"
            autoCapitalize="characters"
            maxLength={60}
            value={enrollment}
            onChangeText={setEnrollment}
            editable={!busy}
          />
          {status}
          <Button
            title="Cadastrar"
            busy={busy}
            onPress={() =>
              run(async () => {
                if (!name.trim() || !email.trim() || !enrollment.trim())
                  throw Error("Preencha todos os campos.");
                await api("/registrations", undefined, {
                  name: name.trim(),
                  email: email.trim(),
                  enrollment: enrollment.trim(),
                });
                setSent(true);
              })
            }
          />
        </>
      )}
      <Button light title="Voltar ao login" onPress={back} disabled={busy} />
    </>
  );
}

export function Recover({
  back,
  initialEmail,
}: {
  back: () => void;
  initialEmail: string;
}) {
  const [email, setEmail] = useState(initialEmail);
  const [step, setStep] = useState<"request" | "code" | "done">("request");
  const [requested, setRequested] = useState(false);
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const { run, status, busy } = useTask({ inlineBusy: true });

  function sendCode() {
    run(async () => {
      if (!email.trim()) throw Error("Informe seu e-mail.");
      await api("/password/recovery", undefined, { email: email.trim() });
      setRequested(true);
      setStep("code");
    });
  }

  return (
    <>
      {step === "done" ? (
        <Notice tone="success">
          Senha definida com sucesso. Entre com sua nova senha.
        </Notice>
      ) : (
        <>
          {step === "code" && requested && (
            <Notice>
              Se houver uma conta associada ao e-mail informado, você receberá
              um código de recuperação.
            </Notice>
          )}
          <EmailInput email={email} change={setEmail} busy={busy} />
          {step === "code" && (
            <>
              <Input
                label="Código ou senha inicial"
                value={code}
                onChangeText={setCode}
                autoCapitalize="characters"
                autoCorrect={false}
                maxLength={32}
                editable={!busy}
              />
              <Input
                label="Nova senha"
                placeholder="Pelo menos 12 caracteres"
                value={password}
                onChangeText={setPassword}
                autoComplete="new-password"
                password
                maxLength={256}
                editable={!busy}
              />
            </>
          )}
          {status}
          {step === "request" ? (
            <>
              <Button title="Enviar código" busy={busy} onPress={sendCode} />
              <Button
                light
                title="Já tenho um código ou senha inicial"
                disabled={busy}
                onPress={() => setStep("code")}
              />
            </>
          ) : (
            <>
              <Button
                title="Definir senha"
                busy={busy}
                onPress={() =>
                  run(async () => {
                    if (!email.trim() || !code.trim() || !password)
                      throw Error("Preencha todos os campos.");
                    if (password.length < 12)
                      throw Error(
                        "Use pelo menos 12 caracteres na nova senha.",
                      );
                    await api("/password/reset", undefined, {
                      email: email.trim(),
                      code: code.trim(),
                      password,
                    });
                    setStep("done");
                  })
                }
              />
              <Button
                light
                title="Solicitar novo código"
                disabled={busy}
                onPress={sendCode}
              />
            </>
          )}
        </>
      )}
      <Button light title="Voltar ao login" onPress={back} disabled={busy} />
    </>
  );
}

function EmailInput({
  email,
  change,
  busy,
}: {
  email: string;
  change: (email: string) => void;
  busy: boolean;
}) {
  return (
    <Input
      label="E-mail"
      placeholder="voce@uema.br"
      keyboardType="email-address"
      autoComplete="email"
      autoCapitalize="none"
      maxLength={190}
      value={email}
      onChangeText={change}
      editable={!busy}
    />
  );
}
