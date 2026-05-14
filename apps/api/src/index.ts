import Fastify from "fastify";
import cors from "@fastify/cors";
import jwt from "@fastify/jwt";
import { authPlugin } from "./plugins/auth.js";
import { authRoutes } from "./routes/auth.js";
import { usersRoutes } from "./routes/users.js";
import { resourcesRoutes } from "./routes/resources.js";
import { environmentsRoutes } from "./routes/environments.js";
import { accessRequestsRoutes } from "./routes/access-requests.js";

const app = Fastify({ logger: true });

await app.register(cors, { origin: true });
await app.register(jwt, {
    secret: "access-request-dev-secret-change-in-production",
});
await app.register(authPlugin);

await app.register(authRoutes, { prefix: "/api/auth" });
await app.register(usersRoutes, { prefix: "/api/users" });
await app.register(resourcesRoutes, { prefix: "/api/resources" });
await app.register(environmentsRoutes, { prefix: "/api/environments" });
await app.register(accessRequestsRoutes, { prefix: "/api/access-requests" });

try {
    await app.listen({ port: 3001 });
} catch (err) {
    app.log.error(err);
    process.exit(1);
}
