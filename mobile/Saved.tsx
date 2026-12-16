import { Alert } from "react-native";
import React, { useState, useEffect } from "react";
import * as fs from "expo-file-system/legacy";
import * as Sharing from "expo-sharing";
import { randomUUID } from "expo-crypto";
import { label, url, type Session, type Course } from "./api";
import {
  Badge,
  Button,
  Caption,
  EmptyState,
  Heading,
  Info,
  Card,
  Notice,
  useTask,
} from "./ui";

import { readIndex, type Local } from "./offline";
function folder(s: Session) {
  return fs.documentDirectory + "ihc-" + s.id + "/";
}
export function readSaved(s: Session) {
  return readIndex(folder(s), fs);
}
export async function localMaterial(session: Session, key: string) {
  const dir = folder(session),
    meta = dir + key + ".meta";
  if (!(await fs.getInfoAsync(meta)).exists) return undefined;
  const entry: Local = JSON.parse(await fs.readAsStringAsync(meta));
  const uri = dir + entry.path;
  return (await fs.getInfoAsync(uri)).exists ? uri : undefined;
}
export async function download(
  session: Session,
  course: Course,
  item: { filename: string; storageKey: string; title: string },
  persist: boolean,
) {
  if (!url || (!__DEV__ && !url.startsWith("https://")))
    throw Error("Endereço da API inválido.");
  const dir = persist ? folder(session) : fs.cacheDirectory + "history/";
  await fs.makeDirectoryAsync(dir, { intermediates: true });
  const uri =
    dir + randomUUID() + "-" + item.filename.replace(/[^a-zA-Z0-9._-]/g, "_");
  const result = await fs.downloadAsync(
    url + "/classes/" + course.id + "/download?key=" + item.storageKey,
    uri,
    { headers: { Authorization: "Bearer " + session.token } },
  );
  if (result.status !== 200) {
    await fs.deleteAsync(uri, { idempotent: true });
    throw Error("Não foi possível baixar o arquivo.");
  }
  if (persist) {
    const entry: Local = {
      title: item.title,
      course: label(course),
      filename: item.filename,
      path: uri.slice(dir.length),
    };
    await fs.writeAsStringAsync(
      dir + item.storageKey + ".meta",
      JSON.stringify(entry),
    );
  } else if (/\.(txt|csv|md)$/i.test(item.filename))
    Alert.alert(item.title, await fs.readAsStringAsync(uri));
  else await Sharing.shareAsync(uri);
}
export function Reader({ uri, name }: { uri: string; name: string }) {
  const [content, set] = useState("");
  const { run, status, busy } = useTask();
  return (
    <>
      {status}
      <Button
        light
        title="Abrir arquivo"
        disabled={busy}
        onPress={() =>
          run(async () => {
            if (/\.(txt|md|csv)$/i.test(name))
              set(await fs.readAsStringAsync(uri));
            else await Sharing.shareAsync(uri);
          })
        }
      />
      {!!content && <Info>{content}</Info>}
    </>
  );
}
export function Saved({ session }: { session: Session }) {
  const [items, set] = useState<Local[]>([]);
  const { run, status, busy } = useTask({ initialLoading: true });
  useEffect(() => {
    run(async () => set(await readSaved(session)));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <>
      {status}
      {!busy && !status && !items.length && (
        <EmptyState>
          Baixe um material na turma para ler sem conexão.
        </EmptyState>
      )}
      {items.map((i) => (
        <Card key={i.path}>
          <Caption>{i.course}</Caption>
          <Heading>{i.title}</Heading>
          <Caption>{i.filename}</Caption>
          {i.missing ? (
            <Notice tone="warning">
              Cópia indisponível. Baixe novamente na turma.
            </Notice>
          ) : (
            <>
              <Badge tone="info">Salvo no aparelho</Badge>
              <Reader uri={folder(session) + i.path} name={i.filename} />
            </>
          )}
        </Card>
      ))}
    </>
  );
}
