import { join } from "node:path";

const dbPath = join(process.cwd(), "db.json");

const restoreDb = () => Bun.write(dbPath, JSON.stringify([]));
const populateDb = (data: any) => Bun.write(dbPath, JSON.stringify(data));

export { restoreDb, populateDb };
