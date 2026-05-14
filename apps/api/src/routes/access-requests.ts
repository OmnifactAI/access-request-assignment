import type { FastifyInstance } from "fastify";
import { db } from "../db/connection.js";

export async function accessRequestsRoutes(app: FastifyInstance) {
    app.get("/", { preHandler: [app.authenticate] }, async () => {
        const rows = await db
            .selectFrom("access_requests as ar")
            .innerJoin("users as requester", "requester.id", "ar.requester_id")
            .innerJoin("resources as resource", "resource.id", "ar.resource_id")
            .innerJoin(
                "environments as environment",
                "environment.id",
                "ar.environment_id"
            )
            .leftJoin("users as decider", "decider.id", "ar.decided_by")
            .select([
                "ar.id",
                "ar.requester_id",
                "ar.resource_id",
                "ar.environment_id",
                "ar.status",
                "ar.justification",
                "ar.requested_permission",
                "ar.access_type",
                "ar.decided_by",
                "ar.decided_at",
                "ar.created_at",
                "requester.display_name as requester_display_name",
                "requester.email as requester_email",
                "requester.role as requester_role",
                "requester.business_role as requester_business_role",
                "requester.department as requester_department",
                "requester.employment_type as requester_employment_type",
                "resource.name as resource_name",
                "environment.name as environment_name",
                "decider.display_name as decider_display_name",
            ])
            .orderBy("ar.created_at", "desc")
            .execute();

        return rows.map((row) => ({
            id: row.id,
            requester_id: row.requester_id,
            resource_id: row.resource_id,
            environment_id: row.environment_id,
            status: row.status,
            justification: row.justification,
            requested_permission: row.requested_permission,
            access_type: row.access_type,
            decided_by: row.decided_by,
            decided_at: row.decided_at,
            created_at: row.created_at,
            requester: {
                id: row.requester_id,
                display_name: row.requester_display_name,
                email: row.requester_email,
                role: row.requester_role,
                business_role: row.requester_business_role,
                department: row.requester_department,
                employment_type: row.requester_employment_type,
            },
            resource: {
                id: row.resource_id,
                name: row.resource_name,
            },
            environment: {
                id: row.environment_id,
                name: row.environment_name,
            },
            decided_by_user: row.decided_by
                ? {
                      id: row.decided_by,
                      display_name: row.decider_display_name,
                  }
                : null,
        }));
    });
}
