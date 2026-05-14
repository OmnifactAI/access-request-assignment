import { type Kysely, sql } from "kysely";

export async function up(db: Kysely<unknown>): Promise<void> {
    await db.schema
        .createTable("users")
        .addColumn("id", "text", (col) => col.primaryKey())
        .addColumn("username", "text", (col) => col.notNull().unique())
        .addColumn("password_hash", "text", (col) => col.notNull())
        .addColumn("role", "text", (col) => col.notNull())
        .addColumn("display_name", "text", (col) => col.notNull())
        .addColumn("email", "text", (col) => col.notNull())
        .addColumn("business_role", "text", (col) => col.notNull())
        .addColumn("department", "text", (col) => col.notNull())
        .addColumn("employment_type", "text", (col) => col.notNull())
        .addColumn("created_at", "text", (col) =>
            col.notNull().defaultTo(sql`(datetime('now'))`)
        )
        .execute();

    await db.schema
        .createTable("resources")
        .addColumn("id", "text", (col) => col.primaryKey())
        .addColumn("name", "text", (col) => col.notNull())
        .addColumn("description", "text", (col) => col.notNull())
        .addColumn("created_at", "text", (col) =>
            col.notNull().defaultTo(sql`(datetime('now'))`)
        )
        .execute();

    await db.schema
        .createTable("environments")
        .addColumn("id", "text", (col) => col.primaryKey())
        .addColumn("name", "text", (col) => col.notNull())
        .addColumn("description", "text", (col) => col.notNull())
        .addColumn("created_at", "text", (col) =>
            col.notNull().defaultTo(sql`(datetime('now'))`)
        )
        .execute();

    await db.schema
        .createTable("access_requests")
        .addColumn("id", "text", (col) => col.primaryKey())
        .addColumn("requester_id", "text", (col) =>
            col.notNull().references("users.id")
        )
        .addColumn("resource_id", "text", (col) =>
            col.notNull().references("resources.id")
        )
        .addColumn("environment_id", "text", (col) =>
            col.notNull().references("environments.id")
        )
        .addColumn("status", "text", (col) =>
            col.notNull().defaultTo("pending")
        )
        .addColumn("justification", "text", (col) => col.notNull())
        .addColumn("requested_permission", "text", (col) => col.notNull())
        .addColumn("access_type", "text", (col) =>
            col.notNull().defaultTo("permanent")
        )
        .addColumn("decided_by", "text", (col) => col.references("users.id"))
        .addColumn("decided_at", "text")
        .addColumn("created_at", "text", (col) =>
            col.notNull().defaultTo(sql`(datetime('now'))`)
        )
        .execute();
}

export async function down(db: Kysely<unknown>): Promise<void> {
    await db.schema.dropTable("access_requests").execute();
    await db.schema.dropTable("environments").execute();
    await db.schema.dropTable("resources").execute();
    await db.schema.dropTable("users").execute();
}
