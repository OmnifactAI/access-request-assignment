import type { FastifyInstance } from "fastify";
import { db } from "../db/connection.js";

export async function usersRoutes(app: FastifyInstance) {
    app.get("/", { preHandler: [app.authenticate] }, async () => {
        return db
            .selectFrom("users")
            .select([
                "id",
                "username",
                "display_name",
                "email",
                "role",
                "business_role",
                "department",
                "employment_type",
                "created_at",
            ])
            .execute();
    });
}
