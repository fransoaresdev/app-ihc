import {
  BookOpen,
  ClipboardList,
  MessageCircleMore,
  CalendarDays,
  History,
  Bell,
  Upload as UploadIcon,
  FilePlus2,
} from "lucide-react-native";
import { colors, spacing } from "./theme";
import React, {
  useState,
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
} from "react";
import {
  BackHandler,
  View,
  StyleSheet,
  useWindowDimensions,
} from "react-native";
import * as Picker from "expo-document-picker";
import * as fs from "expo-file-system/legacy";
import { randomUUID } from "expo-crypto";
import { api, label, url, type Course, type Session } from "./api";
import {
  ServiceCard,
  Badge,
  Button,
  Caption,
  ConfirmDialog,
  Card,
  EmptyState,
  Heading,
  Info,
  Input,
  Notice,
  SelectionButton,
  useTask,
} from "./ui";
import { download, localMaterial, Reader } from "./Saved";
import { InternalScreen, type ScreenHeaderProps } from "./InternalScreen";
import { type Transition } from "./motion";
export type WorkspaceHandle = { openMaterials: () => void };

type Props = { course: Course; session: Session };
type Activity = {
  id: number;
  title: string;
  details: string;
  deadline: string;
  active: number;
  cancelled: number;
  original: number | null;
};
type Document = {
  id: number;
  storageKey: string;
  title: string;
  filename: string;
};
type Version = Document & {
  activity: number;
  currentVersion: number;
  received: string;
  email: string;
};
type Message = {
  parent?: number;
  activity?: number;
  material?: number;
  id: number;
  body: string;
  name: string;
  sent: string;
  created: string;
};
type NoticeEntry = Pick<
  Message,
  "id" | "body" | "created" | "activity" | "material"
> & {
  isRead: number;
};
const menus = [
  "Materiais",
  "Atividades",
  "Interações",
  "Calendário",
  "Histórico",
  "Notificações",
  "Publicar material",
  "Publicar atividade",
] as const;
type Page = (typeof menus)[number];
const icons = [
  BookOpen,
  ClipboardList,
  MessageCircleMore,
  CalendarDays,
  History,
  Bell,
  UploadIcon,
  FilePlus2,
];
const descriptions = [
  "Arquivos e leituras da turma",
  "Publicações e prazos",
  "Dúvidas e contribuições do grupo",
  "Prazos por data",
  "Trabalhos e versões válidas",
  "Avisos desta turma",
];
const date = (s: string) => new Date(s).toLocaleString("pt-BR");
const enc = encodeURIComponent;
export function Workspace(
  props: Props & {
    context: React.ReactNode;
    initialNotices?: boolean;
    exit: () => void;
    ref: React.Ref<WorkspaceHandle>;
    onMaterialsChange: (selected: boolean) => void;
  },
) {
  const { session, course, ref, onMaterialsChange } = props;
  const [transition, setTransition] = useState<Transition>("detail");
  const { width, fontScale } = useWindowDimensions();
  const twoColumns = width >= 360 && fontScale <= 1.3;
  const teacher = session.role === "teacher",
    base = "/classes/" + course.id + "/";
  const [page, go] = useState<Page | undefined>(
      props.initialNotices ? "Notificações" : undefined,
    ),
    [activity, choose] = useState<Activity>();
  const [day, setDay] = useState("");
  const [replacement, replace] = useState<Activity>();
  function openMaterials() {
    replace(undefined);
    choose(undefined);
    setTransition("service");
    go("Materiais");
  }

  useImperativeHandle(ref, () => ({ openMaterials }), []);
  useLayoutEffect(() => {
    onMaterialsChange(page === "Materiais");
  }, [onMaterialsChange, page]);

  function openPage(next: Page) {
    setTransition("service");
    go(next);
  }

  function openActivity(next: Activity) {
    setTransition("detail");
    choose(next);
  }

  function back() {
    setTransition("back");
    if (replacement) {
      replace(undefined);
      choose(replacement);
      go("Atividades");
    } else if (activity) choose(undefined);
    else if (!page || (props.initialNotices && page === "Notificações"))
      props.exit();
    else go(undefined);
  }
  useEffect(() => {
    const sub = BackHandler.addEventListener("hardwareBackPress", () => {
      back();
      return true;
    });
    return () => sub.remove();
  });
  if (!page)
    return (
      <InternalScreen
        key="services"
        authenticated
        transition={transition}
        title="Serviços da turma"
        context={props.context}
        onBack={back}
      >
        {!!course.closed && (
          <Notice>Modo de consulta · Esta turma está encerrada.</Notice>
        )}
        <View style={styles.stack}>
          {[0, 2, 4].map((offset) => (
            <View key={offset} style={[styles.stack, twoColumns && styles.row]}>
              {menus.slice(offset, offset + 2).map((title, index) => (
                <ServiceCard
                  key={title}
                  fill={twoColumns}
                  title={title}
                  detail={descriptions[offset + index]}
                  icon={icons[offset + index]}
                  onPress={() => openPage(title)}
                />
              ))}
            </View>
          ))}
        </View>
        {teacher && !course.closed && (
          <>
            <Heading>Ações do professor</Heading>
            {menus.slice(6).map((m, i) => (
              <Button
                key={m}
                icon={icons[i + 6]}
                title={m}
                light={i === 1}
                onPress={() => openPage(m)}
              />
            ))}
          </>
        )}
      </InternalScreen>
    );

  const header: ScreenHeaderProps = {
    title: replacement ? "Substituir atividade" : activity?.title || page,
    onBack: back,
    context: props.context,
    authenticated: true,
    transition,
  };

  if (!activity && !page.startsWith("Publicar")) {
    return (
      <List
        key={page}
        header={header}
        session={session}
        course={course}
        day={day}
        setDay={setDay}
        page={page}
        base={base}
        choose={openActivity}
      />
    );
  }

  return (
    <InternalScreen
      key={activity ? "activity-" + activity.id : page}
      {...header}
    >
      {activity && page === "Interações" ? (
        <Discussion session={session} course={course} activity={activity.id} />
      ) : activity ? (
        <Details
          {...props}
          activity={activity}
          substitute={() => {
            replace(activity);
            choose(undefined);
            openPage("Publicar atividade");
          }}
        />
      ) : (
        <Publish
          {...props}
          material={page === "Publicar material"}
          original={replacement}
          done={() => {
            replace(undefined);
            openPage(page === "Publicar material" ? "Materiais" : "Atividades");
          }}
        />
      )}
    </InternalScreen>
  );
}
function List({
  header,
  day,
  setDay,
  session,
  course,
  page,
  base,
  choose,
}: Props & {
  header: ScreenHeaderProps;
  day: string;
  setDay: (d: string) => void;
  page: Page;
  base: string;
  choose: (a: Activity) => void;
}) {
  const [query, setQuery] = useState("");
  const [showFilteredMaterials, setShowFilteredMaterials] = useState(false);
  const [restoreMaterials, setRestoreMaterials] = useState(false);
  const [copies, setCopies] = useState<Record<string, string | undefined>>({});
  const [activities, setActivities] = useState<Activity[]>([]),
    [allMaterials, setAllMaterials] = useState<Document[]>([]),
    [filteredMaterials, setFilteredMaterials] = useState<Document[]>([]),
    [versions, setVersions] = useState<Version[]>([]),
    [news, setNews] = useState<NoticeEntry[]>([]);
  const materials = showFilteredMaterials ? filteredMaterials : allMaterials;
  const { run, busy, status } = useTask({ initialLoading: true });
  async function load(term = "") {
    if (page === "Materiais") {
      const list: Document[] = await api(
        base + "materials?q=" + enc(term),
        session,
      );
      const found = await Promise.all(
        list.map(
          async (m) =>
            [m.storageKey, await localMaterial(session, m.storageKey)] as const,
        ),
      );
      setCopies((old) => ({ ...old, ...Object.fromEntries(found) }));
      if (term) setFilteredMaterials(list);
      else setAllMaterials(list);
    } else if (page === "Histórico")
      setVersions(await api(base + "history", session));
    else if (page === "Notificações")
      setNews(await api(base + "notices", session));
    else setActivities(await api(base + "activities", session));
  }
  useEffect(() => {
    run(load);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!restoreMaterials || busy) return;
    setRestoreMaterials(false);
    run(() => load(""));
  }, [restoreMaterials, busy]); // eslint-disable-line react-hooks/exhaustive-deps

  const dayOf = (a: Activity) =>
    new Date(a.deadline).toLocaleDateString("pt-BR");
  async function openNotice(n: NoticeEntry) {
    if (!course.closed && !n.isRead) {
      await api(base + "notices", session, { noticeId: n.id });
      setNews((items) =>
        items.map((entry) =>
          entry.id === n.id ? { ...entry, isRead: 1 } : entry,
        ),
      );
    }
    if (n.activity) {
      const list: Activity[] = await api(base + "activities", session);
      const target = list.find((a) => a.id === n.activity);
      if (target) return choose(target);
    } else {
      const list: Document[] = await api(base + "materials", session);
      const target = list.find((m) => m.id === n.material);
      if (target) return download(session, course, target, false);
    }
    throw Error("Conteúdo indisponível.");
  }
  const calendar = page === "Calendário";
  return (
    <InternalScreen
      {...header}
      search={
        page === "Materiais"
          ? {
              label: "Buscar materiais",
              placeholder: "Título ou nome do arquivo",
              value: query,
              onChange: setQuery,
              onClose: () => {
                setShowFilteredMaterials(false);
                if (showFilteredMaterials) setRestoreMaterials(true);
              },
              onSubmit: () =>
                run(async () => {
                  setShowFilteredMaterials(!!query);
                  await load(query);
                }),
              busy: busy || restoreMaterials,
            }
          : undefined
      }
    >
      {page === "Notificações" && (
        <Caption>Avisos da turma selecionada.</Caption>
      )}
      {status}

      {!busy &&
        !status &&
        !activities.length &&
        !news.length &&
        !materials.length &&
        !versions.length && (
          <EmptyState>Nenhum registro encontrado.</EmptyState>
        )}
      {materials.map((m, index) => {
        const localUri = copies[m.storageKey];
        return (
          <Card key={m.storageKey} enterIndex={index}>
            <Heading>{m.title}</Heading>
            <Info>{m.filename}</Info>
            {localUri ? (
              <>
                <Badge tone="info">Salvo no aparelho</Badge>
                <Reader uri={localUri} name={m.filename} />
              </>
            ) : (
              <>
                <Button
                  light
                  title="Abrir material"
                  onPress={() => run(() => download(session, course, m, false))}
                />
                <Button
                  title="Baixar material"
                  onPress={() =>
                    run(async () => {
                      await download(session, course, m, true);
                      const uri = await localMaterial(session, m.storageKey);
                      if (uri)
                        setCopies((old) => ({ ...old, [m.storageKey]: uri }));
                    })
                  }
                />
              </>
            )}
          </Card>
        );
      })}
      {news.map((n, index) => (
        <Card key={n.id} enterIndex={index}>
          {!course.closed && !n.isRead && (
            <Badge tone="warning">Não lido</Badge>
          )}
          <Caption>{date(n.created)}</Caption>
          <Info>{n.body}</Info>
          <Button
            title="Abrir conteúdo"
            disabled={busy}
            onPress={() => run(() => openNotice(n))}
          />
        </Card>
      ))}
      {versions.map((v) => (
        <Card key={v.storageKey}>
          <Info>
            #{v.activity} • {v.title}
          </Info>
          <Info>
            {v.email} · {date(v.received)}
          </Info>
          <Badge tone={v.currentVersion ? "success" : "neutral"}>
            {v.currentVersion ? "Versão válida" : "Versão anterior"}
          </Badge>
          <Caption>{v.filename}</Caption>
          <Button
            title="Abrir entrega"
            onPress={() => run(() => download(session, course, v, false))}
          />
        </Card>
      ))}
      {calendar &&
        Array.from(new Set(activities.map(dayOf))).map((d) => (
          <SelectionButton
            key={d}
            selected={d === day}
            title={d}
            onPress={() => setDay(d)}
          />
        ))}
      {activities
        .filter((a) => !calendar || dayOf(a) === day)
        .map((a, index) => (
          <Card key={a.id} enterIndex={calendar ? undefined : index}>
            {calendar && <Heading>{date(a.deadline)}</Heading>}
            <Info>
              #{a.id} • {a.title}
            </Info>
            {!calendar && <Info>Prazo • {date(a.deadline)}</Info>}
            <Badge
              tone={a.cancelled ? "danger" : a.active ? "success" : "neutral"}
            >
              {a.cancelled
                ? "Cancelada"
                : a.active
                  ? "Aberta"
                  : "Prazo encerrado"}
            </Badge>
            <Button
              title={
                page === "Interações" ? "Abrir discussão" : "Ver atividade"
              }
              onPress={() => choose(a)}
            />
          </Card>
        ))}
    </InternalScreen>
  );
}
type Upload = { uri: string; name: string; key: string };
async function pick(set: (f: Upload) => void) {
  const result = await Picker.getDocumentAsync({ copyToCacheDirectory: true });
  if (!result.canceled) {
    const { uri, name } = result.assets[0];
    set({ uri, name, key: randomUUID() });
  }
}
async function send(session: Session, path: string, file?: Upload) {
  if (!file) throw Error("Anexe um arquivo.");
  if (!url || (!__DEV__ && !url.startsWith("https://")))
    throw Error("Endereço da API inválido.");
  const response = await fs.uploadAsync(
    url + path + "&name=" + enc(file.name),
    file.uri,
    {
      httpMethod: "POST",
      uploadType: fs.FileSystemUploadType.BINARY_CONTENT,
      headers: {
        Authorization: "Bearer " + session.token,
        "Content-Type": "application/octet-stream",
        "Idempotency-Key": file.key,
      },
    },
  );
  const result = JSON.parse(response.body);
  if (response.status !== 200) throw Error(result.error);
  return result;
}
function Publish({
  session,
  course,
  original,
  material,
  done,
}: Props & { original?: Activity; material: boolean; done: () => void }) {
  const [title, setTitle] = useState(""),
    [details, setDetails] = useState(""),
    [deadline, setDeadline] = useState(""),
    [file, setFile] = useState<Upload>();
  const [confirming, setConfirming] = useState(false);
  const { run, status, busy } = useTask();
  function publish() {
    run(async () => {
      const base = "/classes/" + course.id + "/";
      if (material)
        await send(session, base + "materials?title=" + enc(title), file);
      else {
        const match = /^(\d{2})\/(\d{2})\/(\d{4}) (\d{2}):(\d{2})$/.exec(
          deadline,
        );
        if (!match) throw Error("Use DD/MM/AAAA HH:MM.");
        const [, d, m, y, h, min] = match;
        const when = new Date(+y, +m - 1, +d, +h, +min);
        if (
          when.getDate() !== +d ||
          when.getMonth() !== +m - 1 ||
          when.getHours() !== +h ||
          when.getMinutes() !== +min
        )
          throw Error("Data inválida.");
        await api(base + "activities", session, {
          title,
          details,
          deadline: when.toISOString(),
          original: original?.id,
        });
      }
      done();
    });
  }
  return (
    <Card style={styles.form}>
      {original && (
        <Notice tone="warning">
          A publicação cancela #{original.id} • {original.title}. As entregas
          anteriores serão preservadas.
        </Notice>
      )}
      <Input placeholder="Título" value={title} onChangeText={setTitle} />
      {material ? (
        <>
          <Button
            light
            title="Anexar arquivo"
            disabled={busy}
            onPress={() => run(() => pick(setFile))}
          />
          {file && <Info>Arquivo anexado • {file.name}</Info>}
        </>
      ) : (
        <>
          <Input
            multiline
            placeholder="Instruções"
            value={details}
            onChangeText={setDetails}
          />
          <Input
            placeholder="Prazo local DD/MM/AAAA HH:MM"
            value={deadline}
            onChangeText={setDeadline}
          />
        </>
      )}
      {status}
      <Button
        disabled={busy}
        title={
          original ? "Cancelar original e publicar substituta" : "Publicar"
        }
        onPress={original ? () => setConfirming(true) : publish}
      />
      {original && (
        <ConfirmDialog
          visible={confirming}
          title="Confirmar substituição?"
          message={original.title}
          onDismiss={() => setConfirming(false)}
          onConfirm={publish}
        />
      )}
    </Card>
  );
}
function Details({
  activity: a,
  session,
  course,
  substitute,
}: Props & { activity: Activity; substitute: () => void }) {
  const [file, setFile] = useState<Upload>(),
    [receipt, setReceipt] = useState("");
  const { run, status, busy } = useTask();
  const base = "/classes/" + course.id + "/";
  return (
    <>
      <Card>
        <Info>
          #{a.id} · Prazo {date(a.deadline)}
        </Info>
        <Info>{a.details}</Info>
        {!!a.original && (
          <Info>
            Substitui #{a.original}. Envio facultativo para quem já entregou na
            original.
          </Info>
        )}
        <Badge tone={a.cancelled ? "danger" : a.active ? "success" : "neutral"}>
          {a.cancelled ? "Cancelada" : a.active ? "Aberta" : "Prazo encerrado"}
        </Badge>
        {!course.closed && !a.cancelled && session.role === "teacher" && (
          <Button title="Substituir atividade" onPress={substitute} />
        )}
        {!course.closed && !!a.active && session.role === "student" && (
          <>
            {file ? (
              <Notice tone="warning">Arquivo pendente · {file.name}</Notice>
            ) : receipt ? (
              <Notice tone="success">{receipt}</Notice>
            ) : (
              <Caption>
                Consulte o Histórico para conferir entregas anteriores.
              </Caption>
            )}
            <Button
              light
              title="Selecionar arquivo"
              disabled={busy}
              onPress={() => run(() => pick(setFile))}
            />
            {file && (
              <Button
                title="Enviar ou reenviar"
                disabled={busy}
                onPress={() =>
                  run(async () => {
                    const result = await send(
                      session,
                      base + "submit?activity=" + a.id,
                      file,
                    );
                    setReceipt(
                      "Entrega recebida • " +
                        result.filename +
                        " • " +
                        result.activity +
                        " • " +
                        label(result.course) +
                        " • " +
                        date(result.received),
                    );
                    setFile(undefined);
                  })
                }
              />
            )}
            {status}
          </>
        )}
      </Card>
      {session.role === "teacher" && (
        <Review session={session} course={course} activity={a.id} />
      )}
      <Discussion session={session} course={course} activity={a.id} />
    </>
  );
}
function Review({ session, course, activity }: Props & { activity: number }) {
  const [items, set] = useState<Version[]>();
  const { run, status } = useTask();
  return (
    <Card>
      <Button
        title="Conferir entregas válidas"
        onPress={() =>
          run(async () => {
            const list: Version[] = await api(
              "/classes/" + course.id + "/history",
              session,
            );
            set(
              list.filter((v) => v.activity === activity && v.currentVersion),
            );
          })
        }
      />
      {status}
      {!status && items?.length === 0 && (
        <EmptyState>Nenhuma entrega.</EmptyState>
      )}
      {items?.map((v) => (
        <View key={v.storageKey} style={styles.stack}>
          <Info>
            Entrega recebida • {v.email} · {date(v.received)}
          </Info>
          <Button
            light
            title={"Abrir " + v.filename}
            onPress={() => run(() => download(session, course, v, false))}
          />
        </View>
      ))}
    </Card>
  );
}
function Discussion({
  session,
  course,
  activity,
}: Props & { activity: number }) {
  const [reply, respond] = useState<Message>();
  const [teams, setTeams] = useState<{ team: string }[]>([]),
    [team, setTeam] = useState(""),
    [items, set] = useState<Message[]>([]),
    [body, edit] = useState("");
  const { run, status, busy } = useTask({ initialLoading: true });
  const base = "/classes/" + course.id + "/";
  const path = (name: string) =>
    base + "messages?activity=" + activity + (name ? "&team=" + enc(name) : "");
  async function load(name: string) {
    set(await api(path(name), session));
  }
  useEffect(() => {
    run(async () => {
      setTeams(await api(base + "teams", session));
      await load("");
    });
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <View style={styles.stack}>
      <Heading>Discussão</Heading>
      {["", ...teams.map((t) => t.team)].map((name) => (
        <SelectionButton
          key={name}
          selected={name === team}
          title={name ? "Grupo " + name : "Toda a turma"}
          onPress={() =>
            run(async () => {
              respond(undefined);
              setTeam(name);
              set([]);
              edit("");
              await load(name);
            })
          }
        />
      ))}
      {status}
      {!busy && !status && !items.length && (
        <EmptyState>Sem mensagens.</EmptyState>
      )}
      {items
        .filter((m) => !m.parent)
        .map((m) => (
          <Card key={m.id}>
            <Info>
              {m.name} · {date(m.sent)}
            </Info>
            <Info>{m.body}</Info>
            {items
              .filter((child) => child.parent === m.id)
              .map((child) => (
                <View key={child.id} style={styles.reply}>
                  <Info>
                    {child.name} · {date(child.sent)}
                  </Info>
                  <Info>{child.body}</Info>
                </View>
              ))}
            {!course.closed && (
              <Button
                light
                title={team ? "Comentar contribuição" : "Responder"}
                onPress={() => respond(m)}
              />
            )}
          </Card>
        ))}
      {reply && (
        <Card>
          <Info>
            Em resposta a {reply.name} • {reply.body}
          </Info>
          <Button
            light
            title="Cancelar resposta"
            onPress={() => respond(undefined)}
          />
        </Card>
      )}
      {!course.closed && (
        <>
          <Input
            multiline
            placeholder={
              team ? "Mensagem ao grupo " + team : "Mensagem para a turma"
            }
            value={body}
            onChangeText={edit}
          />
          <Button
            title="Enviar mensagem"
            disabled={busy}
            onPress={() =>
              run(async () => {
                await api(path(team), session, { body, parent: reply?.id });
                respond(undefined);
                edit("");
                await load(team);
              })
            }
          />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  stack: { gap: spacing.md },
  row: { flexDirection: "row" },
  form: { gap: spacing.lg },
  reply: {
    paddingLeft: spacing.md,
    gap: spacing.xs,
    borderLeftWidth: 2,
    borderLeftColor: colors.primarySoft,
  },
});
