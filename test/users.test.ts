import { describe, test, expect, beforeEach, afterAll } from "bun:test";
import { users, existingId, inventedId } from "./fixtures";
import { restoreDb, populateDb } from "./utils";
import { created, deleteById, getAll, getById, updatedById } from "../users";

describe("users", () => {
  beforeEach(() => populateDb(users));
  afterAll(() => restoreDb);
  describe("getAll", () => {
    test("Deve retornar um array vazio", async () => {
      restoreDb();
      const data = await getAll();
      expect(data).toEqual([]);
    });
    test("Deve retornar todos os dados", async () => {
      const data = await getAll();
      expect(data).toEqual(users);
    });
  });
  describe("getById", () => {
    test("Deve retornar undefined quando o ID não existir", async () => {
      const data = await getById(inventedId);
      expect(data).toBeUndefined();
    });
    test("Deve retornar com ID existente", async () => {
      const data = await getById(existingId);
      expect(data).toEqual(users[0]);
    });
  });
  describe("created", () => {
    test("Deve retornar o item criado", async () => {
      const newUser = { id: users.length + 1, nome: "Test" };
      const user = await created(newUser.nome);
      expect(user).toEqual(newUser);
    });
    test("Deve adicionar o item no banco de dados", async () => {
      const newUser = { id: users.length + 1, nome: "Test" };
      const { id } = await created(newUser.nome);
      const user = await getById(id);
      expect(user).toEqual(newUser);
    });
  });
  describe("updatedById", () => {
    test("Deve retornar undefined quando o ID não existir", async () => {
      const user = await getById(inventedId);
      expect(user).toBeUndefined();
    });
    test("Deve atualizar o item e não retornar", async () => {
      const newUser = { id: existingId, nome: "Test" };
      const user = await updatedById(newUser.id, newUser.nome);
      expect(user).toBeUndefined();
    });
    test("Deve atualizar o item no banco de dados", async () => {
      const newUser = { id: existingId, nome: "Test" };
      const user = await updatedById(newUser.id, newUser.nome);
      const updatedUser = await getById(newUser.id);
      expect(updatedUser).toEqual(newUser);
    });
  });
  describe("deletedById", () => {
    test("Deve retornar undefined quando o ID não existir", async () => {
      const user = await getById(inventedId);
      expect(user).toBeUndefined();
    });
    test("Deve deletar o item e não retornar", async () => {
      const user = await deleteById(existingId);
      expect(user).toBeUndefined();
    });
    test("Deve deletar o item no banco de dados", async () => {
      await deleteById(existingId);
      const user = await getAll();
      expect(user).toEqual(users.filter((user) => user.id !== existingId));
    });
  });
});
