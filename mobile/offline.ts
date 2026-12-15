export type Local = {
  course: string;
  title: string;
  filename: string;
  path: string;
  missing?: boolean;
};
type Storage = {
  getInfoAsync: (path: string) => Promise<{ exists: boolean }>;
  readDirectoryAsync: (path: string) => Promise<string[]>;
  readAsStringAsync: (path: string) => Promise<string>;
};
export async function readIndex(dir: string, fs: Storage) {
  const items: Local[] = [];
  if (!(await fs.getInfoAsync(dir)).exists) return items;
  for (const name of await fs.readDirectoryAsync(dir)) {
    if (!name.endsWith(".meta")) continue;
    const item: Local = JSON.parse(await fs.readAsStringAsync(dir + name));
    items.push({
      ...item,
      missing: !(await fs.getInfoAsync(dir + item.path)).exists,
    });
  }
  return items;
}
