export const url = process.env.EXPO_PUBLIC_API_URL?.replace(/\/$/, "");
export type Session = {
  token: string;
  id: number;
  name: string;
  role: "student" | "teacher" | "admin";
};
export type Course = {
  id: number;
  subject: string;
  section: string;
  semester: string;
  linked: number;
  closed: number;
  status: string;
};
export const label = (c: Course) =>
  c.subject + " · Turma " + c.section + " · " + c.semester;
export async function api(path: string, session?: Session, data?: object) {
  if (!url || (!__DEV__ && !url.startsWith("https://")))
    throw Error("Configure o endereço HTTPS da API.");

  const response = await fetch(url + path, {
    method: data ? "POST" : "GET",
    headers: {
      Authorization: "Bearer " + session?.token,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  const result = await response.json();
  if (!response.ok) throw Error(result.error);
  return result;
}
