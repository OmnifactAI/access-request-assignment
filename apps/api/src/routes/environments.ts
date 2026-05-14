import type { FastifyInstance } from "fastify";
import { db } from "../db/connection.js";

export async function environmentsRoutes(app: FastifyInstance) {
    app.get("/", { preHandler: [app.authenticate] }, async () => {
        return db.selectFrom("environments").selectAll().execute();
    });
}
