import type { FastifyInstance } from "fastify";
import bcrypt from "bcrypt";
import { db } from "../db/connection.js";

export async function authRoutes(app: FastifyInstance) {
    app.post<{ Body: { username: string; password: string } }>(
        "/login",
        async (request, reply) => {
            const { username, password } = request.body;

            const user = await db
                .selectFrom("users")
                .selectAll()
                .where("username", "=", username)
                .executeTakeFirst();

            if (!user) {
                return reply.status(401).send({ error: "Invalid credentials" });
            }

            const valid = await bcrypt.compare(password, user.password_hash);
            if (!valid) {
                return reply.status(401).send({ error: "Invalid credentials" });
            }

            const token = app.jwt.sign({
                id: user.id,
                username: user.username,
                role: user.role,
            });

            return {
                token,
                user: {
                    id: user.id,
                    username: user.username,
                    display_name: user.display_name,
                    email: user.email,
                    role: user.role,
                    business_role: user.business_role,
                    department: user.department,
                    employment_type: user.employment_type,
                    created_at: user.created_at,
                },
            };
        }
    );

    app.get("/me", { preHandler: [app.authenticate] }, async (request) => {
        const user = await db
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
            .where("id", "=", request.user.id)
            .executeTakeFirst();

        if (!user) {
            throw { statusCode: 404, message: "User not found" };
        }

        return user;
    });
}
