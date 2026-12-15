import {
  useFonts,
  Manrope_400Regular,
  Manrope_500Medium,
  Manrope_700Bold,
  Manrope_800ExtraBold,
} from "@expo-google-fonts/manrope";
import {
  Bell,
  BookOpenCheck,
  ClipboardCheck,
  UsersRound,
  UserRound,
} from "lucide-react-native";
import React, { useState, useEffect } from "react";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  Text,
  View,
  KeyboardAvoidingView,
  Platform,
  BackHandler,
  StyleSheet,
} from "react-native";
import * as Secure from "expo-secure-store";
import { api, label, type Course, type Session } from "./api";
import { colors, radii, sizes, spacing, typography } from "./theme";
import {
  Badge,
  Button,
  Caption,
  Card,
  EmptyState,
  Heading,
  IconTile,
  Info,
  Input,
  SelectionButton,
  useTask,
} from "./ui";
import { Workspace } from "./Workspace";
import { Saved } from "./Saved";
import { Recover, Register } from "./AuthForms";
import { Registrations } from "./Registrations";
import { InternalScreen } from "./InternalScreen";

const roles = {
  student: "Aluno",
  teacher: "Professor",
  admin: "Administração",
};
type Destination = "home" | "account" | "notices" | "saved" | "registrations";

export default function App() {
  const [fonts, fontError] = useFonts({
    Manrope_400Regular,
    Manrope_500Medium,
    Manrope_700Bold,
    Manrope_800ExtraBold,
  });
  const [history, setHistory] = useState<Destination[]>(["home"]);
  const destination = history[history.length - 1];
  const [session, setSession] = useState<Session>();
  const [course, select] = useState<Course>();
  const logout = useTask();

  useEffect(() => {
    const s = Secure.getItem("session");
    if (s) setSession(JSON.parse(s));
  }, []);

  function navigate(next: Destination) {
    select(undefined);
    setHistory((current) => {
      const index = current.indexOf(next);
      return index === -1 ? [...current, next] : current.slice(0, index + 1);
    });
  }

  function back() {
    setHistory((current) =>
      current.length > 1 ? current.slice(0, -1) : current,
    );
  }

  const canGoBack = history.length > 1;

  useEffect(() => {
    const listener = BackHandler.addEventListener("hardwareBackPress", () => {
      if (course || !canGoBack) return false;
      back();
      return true;
    });
    return () => listener.remove();
  }, [course, canGoBack]);

  const onBack = canGoBack ? back : undefined;
  const homeTitle =
    session?.role === "admin"
      ? "Solicitações de acesso"
      : session?.role === "teacher"
        ? "Minhas turmas"
        : "Olá, " + session?.name;

  return (
    <SafeAreaProvider>
      <SafeAreaView
        edges={["left", "right", "bottom"]}
        style={[styles.safe, !session && styles.loginSafe]}
      >
        {!fonts && !fontError ? (
          <View style={styles.startup}>
            <ActivityIndicator
              accessibilityLabel="Carregando aplicativo"
              color={colors.primary}
            />
          </View>
        ) : (
          <KeyboardAvoidingView
            style={styles.flex}
            behavior={Platform.OS === "ios" ? "padding" : undefined}
          >
            {!session ? (
              <Login done={setSession} />
            ) : (
              <>
                {course ? (
                  <Workspace
                    key={course.id}
                    changeCourse={() => navigate("home")}
                    initialNotices={destination === "notices"}
                    exit={() => select(undefined)}
                    context={
                      <ClassContext
                        course={course}
                        teacher={
                          session.role === "teacher" ? session.name : undefined
                        }
                      />
                    }
                    course={course}
                    session={session}
                  />
                ) : destination === "account" ? (
                  <InternalScreen
                    key="account"
                    title="Minha conta"
                    onBack={onBack}
                  >
                    <Card>
                      <IconTile icon={UserRound} />
                      <Heading>{session.name}</Heading>
                      <Badge>{roles[session.role]}</Badge>
                      {logout.status}
                      <Button
                        light
                        title="Sair da conta"
                        disabled={logout.busy}
                        onPress={() =>
                          logout.run(async () => {
                            await Secure.deleteItemAsync("session");
                            navigate("home");
                            setSession(undefined);
                            api("/logout", session, {}).catch(() => {});
                          })
                        }
                      />
                    </Card>
                  </InternalScreen>
                ) : destination === "saved" ? (
                  <InternalScreen
                    key="saved"
                    title="Materiais salvos"
                    onBack={onBack}
                  >
                    <Saved session={session} />
                  </InternalScreen>
                ) : session.role === "admin" &&
                  destination === "registrations" ? (
                  <InternalScreen
                    key="registrations"
                    title="Validação de cadastros"
                    onBack={onBack}
                  >
                    <Registrations session={session} />
                  </InternalScreen>
                ) : (
                  <Courses
                    key={destination}
                    title={destination === "notices" ? "Avisos" : homeTitle}
                    onBack={onBack}
                    session={session}
                    select={select}
                    notices={destination === "notices"}
                    saved={() => navigate("saved")}
                  />
                )}
                <View style={styles.navigation}>
                  <View style={styles.navigationContent}>
                    <SelectionButton
                      selected={
                        destination === "home" || destination === "saved"
                      }
                      icon={
                        session.role === "admin"
                          ? ClipboardCheck
                          : BookOpenCheck
                      }
                      title={session.role === "admin" ? "Pedidos" : "Turmas"}
                      onPress={() => navigate("home")}
                    />
                    {session.role === "admin" && (
                      <SelectionButton
                        selected={destination === "registrations"}
                        icon={UsersRound}
                        title="Cadastros"
                        onPress={() => navigate("registrations")}
                      />
                    )}
                    {session.role !== "admin" && (
                      <SelectionButton
                        selected={destination === "notices"}
                        icon={Bell}
                        title="Avisos"
                        onPress={() => navigate("notices")}
                      />
                    )}
                    <SelectionButton
                      selected={destination === "account"}
                      icon={UserRound}
                      title="Conta"
                      onPress={() => navigate("account")}
                    />
                  </View>
                </View>
              </>
            )}
          </KeyboardAvoidingView>
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

function Login({ done }: { done: (session: Session) => void }) {
  const [screen, setScreen] = useState<"login" | "recover" | "register">(
    "login",
  );
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { run, status, busy } = useTask({ inlineBusy: true });
  useEffect(() => {
    const listener = BackHandler.addEventListener("hardwareBackPress", () => {
      if (screen === "login") return false;
      setScreen("login");
      return true;
    });
    return () => listener.remove();
  }, [screen]);

  function open(next: "recover" | "register") {
    setPassword("");
    setScreen(next);
  }
  function submit() {
    run(async () => {
      const session = await api("/login", undefined, { email, password });
      await Secure.setItemAsync("session", JSON.stringify(session));
      done(session);
    });
  }

  if (screen !== "login") {
    const backToLogin = () => setScreen("login");
    return (
      <InternalScreen
        key={screen}
        title={
          screen === "recover"
            ? "Recuperação de senha"
            : "Cadastro de novo usuário"
        }
        onBack={backToLogin}
      >
        {screen === "recover" ? (
          <Recover initialEmail={email} back={backToLogin} />
        ) : (
          <Register back={backToLogin} />
        )}
      </InternalScreen>
    );
  }

  return (
    <SafeAreaView edges={["top"]} style={styles.flex}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        contentContainerStyle={styles.loginScroll}
      >
        <View style={styles.loginShell}>
          <View style={styles.hero}>
            <View style={styles.brand}>
              <BookOpenCheck
                size={sizes.icon}
                color={colors.primaryForeground}
              />
              <Text accessibilityRole="header" style={styles.brandTitle}>
                APP-IHC
              </Text>
            </View>
            <Text style={styles.heroDetail}>
              Materiais, atividades e conversas acadêmicas organizados no
              contexto da sua turma.
            </Text>
          </View>
          <View style={styles.loginBody}>
            <Heading>Entrar com suas credenciais</Heading>
            <Input
              label="E-mail"
              placeholder="voce@uema.br"
              keyboardType="email-address"
              autoComplete="email"
              autoCapitalize="none"
              value={email}
              editable={!busy}
              onChangeText={setEmail}
            />
            <Input
              label="Senha"
              placeholder="Digite sua senha"
              autoComplete="current-password"
              password
              value={password}
              editable={!busy}
              onChangeText={setPassword}
              returnKeyType="go"
              onSubmitEditing={submit}
            />
            {status}
            <View>
              <Button title="Entrar" busy={busy} onPress={submit} />
              <View style={styles.loginLinks}>
                <Pressable
                  accessibilityRole="link"
                  disabled={busy}
                  onPress={() => open("recover")}
                  style={styles.loginLink}
                >
                  {({ pressed }) => (
                    <Text
                      style={[
                        styles.loginLinkText,
                        pressed && styles.loginLinkPressed,
                      ]}
                    >
                      Esqueceu a senha
                    </Text>
                  )}
                </Pressable>
                <Pressable
                  accessibilityRole="link"
                  disabled={busy}
                  onPress={() => open("register")}
                  style={[styles.loginLink, styles.rightLink]}
                >
                  {({ pressed }) => (
                    <Text
                      style={[
                        styles.loginLinkText,
                        pressed && styles.loginLinkPressed,
                      ]}
                    >
                      Não sou cadastrado
                    </Text>
                  )}
                </Pressable>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function ClassContext({
  course,
  teacher,
}: {
  course: Course;
  teacher?: string;
}) {
  return (
    <View style={styles.context}>
      <Heading>{course.subject}</Heading>
      <View style={styles.contextDetails}>
        <Caption>
          Turma {course.section} · {course.semester}
        </Caption>
        <Badge tone={course.closed ? "neutral" : "success"}>
          {course.closed ? "Encerrada" : "Em andamento"}
        </Badge>
      </View>
      {teacher && <Caption>{teacher}</Caption>}
    </View>
  );
}

function Courses({
  title,
  onBack,
  session,
  select,
  saved,
  notices = false,
}: {
  title: string;
  onBack?: () => void;
  session: Session;
  select: (c: Course) => void;
  saved: () => void;
  notices?: boolean;
}) {
  const admin = session.role === "admin";
  const [items, set] = useState<(Course & { email: string })[]>([]);
  const [query, search] = useState("");
  const [previous, setPrevious] = useState(false);
  const { run, status, busy } = useTask();

  async function load() {
    set(await api(admin ? "/requests" : "/classes", session));
  }
  useEffect(() => {
    run(load);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const filtered = items.filter(
    (c) =>
      label(c).toLowerCase().includes(query.toLowerCase()) &&
      (admin ||
        (!notices && !c.linked) ||
        (!!c.linked && (notices || !!c.closed === previous))),
  );
  const listed = filtered.filter((c) => admin || c.linked);
  const discoverable = admin ? [] : filtered.filter((c) => !c.linked);

  return (
    <InternalScreen
      title={title}
      onBack={onBack}
      search={
        !admin && !notices
          ? {
              label: "Buscar turma",
              placeholder: "Disciplina, turma ou semestre",
              value: query,
              onChange: search,
            }
          : undefined
      }
    >
      {!admin && !notices && (
        <>
          <View
            accessibilityRole="tablist"
            accessibilityLabel="Período das turmas"
            style={styles.tabs}
          >
            {[false, true].map((tab) => (
              <SelectionButton
                key={String(tab)}
                tab
                title={tab ? "Turmas anteriores" : "Turmas atuais"}
                selected={tab === previous}
                onPress={() => setPrevious(tab)}
              />
            ))}
          </View>
          <Button light title="Materiais salvos" onPress={saved} />
        </>
      )}
      <Heading>
        {admin
          ? "Pedidos dos estudantes"
          : notices
            ? "Filtrar por turma"
            : previous
              ? "Histórico de turmas"
              : "Em andamento"}
      </Heading>
      <Button
        light
        title="Atualizar"
        disabled={busy}
        onPress={() => run(load)}
      />
      {status}
      {!busy && !status && !listed.length && (
        <EmptyState>
          {admin ? "Nenhum pedido encontrado." : "Nenhuma turma encontrada."}
        </EmptyState>
      )}
      {listed.map((c) =>
        admin ? (
          <Card key={c.id}>
            <Badge tone="warning">Pendente</Badge>
            <Heading>{c.subject}</Heading>
            <Caption>
              Turma {c.section} · {c.semester}
            </Caption>
            <Info>{c.email}</Info>
            {["Aprovado", "Recusado"].map((s) => (
              <Button
                key={s}
                destructive={s === "Recusado"}
                title={s === "Aprovado" ? "Aprovar" : "Recusar"}
                disabled={busy}
                onPress={() =>
                  run(async () => {
                    await api("/requests/" + c.id, session, { status: s });
                    await load();
                  })
                }
              />
            ))}
          </Card>
        ) : (
          <ClassCard
            key={c.id}
            course={c}
            teacher={session.role === "teacher" ? session.name : undefined}
          >
            <Button
              title={notices ? "Ver avisos" : "Abrir serviços"}
              onPress={() => select(c)}
            />
          </ClassCard>
        ),
      )}
      {!!discoverable.length && (
        <>
          <Heading>Descobrir turmas</Heading>
          <Caption>Solicite ingresso para acessar os serviços.</Caption>
          {discoverable.map((c) => (
            <ClassCard key={c.id} course={c}>
              {c.status !== "Pendente" && !c.closed && (
                <Button
                  light
                  title="Solicitar acesso"
                  disabled={busy}
                  onPress={() =>
                    run(async () => {
                      await api("/classes/" + c.id + "/request", session, {});
                      await load();
                    })
                  }
                />
              )}
            </ClassCard>
          ))}
        </>
      )}
    </InternalScreen>
  );
}

function ClassCard({
  course,
  teacher,
  children,
}: {
  course: Course;
  teacher?: string;
  children: React.ReactNode;
}) {
  const state: {
    text: string;
    tone: React.ComponentProps<typeof Badge>["tone"];
  } = course.closed
    ? { text: "Encerrada · Somente consulta", tone: "neutral" }
    : course.status === "Recusado"
      ? { text: "Solicitação recusada", tone: "danger" }
      : course.status === "Aprovado"
        ? { text: "Solicitação aprovada", tone: "success" }
        : course.status === "Pendente"
          ? { text: "Solicitação pendente", tone: "warning" }
          : course.linked
            ? { text: "Em andamento", tone: "success" }
            : { text: course.status || "Sem vínculo", tone: "neutral" };

  return (
    <Card style={styles.classCard}>
      <View style={styles.contextDetails}>
        <Badge tone={state.tone}>{state.text}</Badge>
        <Caption>{course.semester}</Caption>
      </View>
      <Heading>{course.subject}</Heading>
      <Caption>
        Turma {course.section}
        {teacher ? " · " + teacher : ""}
      </Caption>
      {children}
    </Card>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  safe: { flex: 1, backgroundColor: colors.background },
  loginSafe: { backgroundColor: colors.page },
  startup: { flex: 1, alignItems: "center", justifyContent: "center" },
  brand: { flexDirection: "row", alignItems: "center", gap: spacing.sm },
  brandTitle: { ...typography.heading, color: colors.primaryForeground },
  context: { gap: spacing.xs },
  contextDetails: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: spacing.sm,
  },
  navigation: {
    backgroundColor: colors.card,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  navigationContent: {
    width: "100%",
    maxWidth: sizes.content,
    alignSelf: "center",
    flexDirection: "row",
    gap: spacing.sm,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.sm,
  },
  loginScroll: { flexGrow: 1 },
  loginShell: {
    flexGrow: 1,
    width: "100%",
    maxWidth: sizes.content,
    alignSelf: "center",
    borderRadius: radii.shell,
    overflow: "hidden",
    backgroundColor: colors.primary,
  },
  hero: {
    backgroundColor: colors.primary,
    gap: spacing.md,
    padding: spacing.xxl,
  },
  heroDetail: { ...typography.body, color: colors.primarySoft },
  loginLinks: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: spacing.sm,
  },
  loginLink: {
    flexShrink: 1,
    minHeight: sizes.action,
    justifyContent: "center",
  },
  rightLink: { alignItems: "flex-end" },
  loginLinkText: {
    ...typography.caption,
    color: colors.mutedForeground,
    textDecorationLine: "underline",
  },
  loginLinkPressed: { color: colors.primary },
  loginBody: {
    flexGrow: 1,
    padding: spacing.xl,
    paddingTop: spacing.xxl,
    gap: spacing.lg,
    backgroundColor: colors.background,
    borderTopLeftRadius: radii.shell,
    borderTopRightRadius: radii.shell,
  },
  tabs: {
    flexDirection: "row",
    backgroundColor: colors.muted,
    borderRadius: radii.control,
    padding: spacing.xs,
    gap: spacing.xs,
  },
  classCard: { backgroundColor: colors.classCard },
});
