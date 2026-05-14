import fp from "fastify-plugin";
import type { FastifyInstance, FastifyRequest } from "fastify";

declare module "fastify" {
    interface FastifyRequest {
        user: { id: string; username: string; role: string };
    }
}

declare module "@fastify/jwt" {
    interface FastifyJWT {
        payload: { id: string; username: string; role: string };
        user: { id: string; username: string; role: string };
    }
}

export const authPlugin = fp(async (app: FastifyInstance) => {
    app.decorate("authenticate", async (request: FastifyRequest) => {
        await request.jwtVerify();
    });
});

declare module "fastify" {
    interface FastifyInstance {
        authenticate: (request: FastifyRequest) => Promise<void>;
    }
}
