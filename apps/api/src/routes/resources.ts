import type { FastifyInstance } from "fastify";
import { db } from "../db/connection.js";

export async function resourcesRoutes(app: FastifyInstance) {
    app.get("/", { preHandler: [app.authenticate] }, async () => {
        return db.selectFrom("resources").selectAll().execute();
    });
}
