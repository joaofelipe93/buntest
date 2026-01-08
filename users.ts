import path from "node:path";

interface User {
  id: number;
  nome: string;
}

const fileDb = path.join(import.meta.dir, "db.json");

const readDb = async () => {
  const data = Bun.file(fileDb);
  return data.json();
};
const saveChanges = async (data: User[]) =>
  await Bun.write(fileDb, JSON.stringify(data));

const getAll = readDb;
const getById = async (id: number | undefined) => {
  const users = await readDb();
  return users.find((user: User) => user.id === id);
};
const created = async (data: string) => {
  const users = await readDb();
  const newUser = {
    nome: data,
    id: users.length + 1,
  };
  await saveChanges(users.concat([newUser]));
  return newUser;
};
const updatedById = async (id: number | undefined, nome: string) => {
  const users = await readDb();
  const newData = users.map((current: User) =>
    current.id === id ? { ...current, nome } : current
  );
  await saveChanges(newData);
};
const deleteById = async (id: number | undefined) => {
  const users = await readDb();
  await saveChanges(users.filter((current: User) => current.id !== id));
};

export { getAll, getById, created, updatedById, deleteById };
