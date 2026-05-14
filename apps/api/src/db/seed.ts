import { FileMigrationProvider, Migrator } from "kysely";
import { db } from "./connection.js";
import bcrypt from "bcrypt";
import { promises as fs } from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function runMigrations() {
    const migrator = new Migrator({
        db,
        provider: new FileMigrationProvider({
            fs,
            path,
            migrationFolder: path.join(__dirname, "migrations"),
        }),
    });

    const { error, results } = await migrator.migrateToLatest();

    results?.forEach((it) => {
        if (it.status === "Success") {
            console.log(
                `Migration "${it.migrationName}" executed successfully`
            );
        } else if (it.status === "Error") {
            console.error(`Migration "${it.migrationName}" failed`);
        }
    });

    if (error) {
        console.error("Migration failed:", error);
        throw error;
    }
}

async function seed() {
    const passwordHash = await bcrypt.hash("password123", 10);

    const users = [
        {
            id: "u_admin",
            username: "admin",
            password_hash: passwordHash,
            role: "admin",
            display_name: "Admin User",
            email: "admin@company.com",
            business_role: "IT Administrator",
            department: "IT",
            employment_type: "employee",
        },
        {
            id: "u_alice",
            username: "alice",
            password_hash: passwordHash,
            role: "approver",
            display_name: "Alice Manager",
            email: "alice@company.com",
            business_role: "Engineering Manager",
            department: "Engineering",
            employment_type: "employee",
        },
        {
            id: "u_bob",
            username: "bob",
            password_hash: passwordHash,
            role: "requester",
            display_name: "Bob Engineer",
            email: "bob@company.com",
            business_role: "Backend Engineer",
            department: "Engineering",
            employment_type: "employee",
        },
        {
            id: "u_carol",
            username: "carol",
            password_hash: passwordHash,
            role: "requester",
            display_name: "Carol Support",
            email: "carol@company.com",
            business_role: "Customer Support Specialist",
            department: "Customer Support",
            employment_type: "employee",
        },
    ];

    const resources = [
        {
            id: "r_github",
            name: "GitHub",
            description: "Source control and organization administration",
        },
        {
            id: "r_datadog",
            name: "Datadog",
            description:
                "Production observability, monitoring, and incident response",
        },
        {
            id: "r_salesforce",
            name: "Salesforce",
            description: "Customer account and support data",
        },
        {
            id: "r_production_database",
            name: "Production Database",
            description: "Primary database containing application data",
        },
        {
            id: "r_admin_console",
            name: "Admin Console",
            description: "Internal console for privileged operational actions",
        },
    ];

    const environments = [
        {
            id: "e_organization",
            name: "Organization",
            description: "Organization-wide access scope",
        },
        {
            id: "e_production",
            name: "Production",
            description: "Live production systems and data",
        },
        {
            id: "e_customer_data",
            name: "Customer Data",
            description: "Customer-facing account and support records",
        },
        {
            id: "e_internal_tools",
            name: "Internal Tools",
            description: "Internal administrative tooling",
        },
    ];

    const now = new Date().toISOString();

    const accessRequests = [
        {
            id: "ar_1",
            requester_id: "u_bob",
            resource_id: "r_github",
            environment_id: "e_organization",
            status: "pending",
            justification:
                "Need write access to maintain deployment workflow files for the payments service",
            requested_permission: "Repository write",
            access_type: "permanent",
            decided_by: null,
            decided_at: null,
            created_at: now,
        },
        {
            id: "ar_2",
            requester_id: "u_carol",
            resource_id: "r_salesforce",
            environment_id: "e_customer_data",
            status: "pending",
            justification:
                "Need access to customer account records to resolve support escalations",
            requested_permission: "Read-only customer records",
            access_type: "permanent",
            decided_by: null,
            decided_at: null,
            created_at: now,
        },
        {
            id: "ar_3",
            requester_id: "u_bob",
            resource_id: "r_datadog",
            environment_id: "e_production",
            status: "approved",
            justification:
                "Need monitor and dashboard access for production incident response",
            requested_permission: "Monitor editor",
            access_type: "permanent",
            decided_by: "u_alice",
            decided_at: now,
            created_at: now,
        },
        {
            id: "ar_4",
            requester_id: "u_carol",
            resource_id: "r_production_database",
            environment_id: "e_production",
            status: "rejected",
            justification:
                "Need direct database write access to correct customer records",
            requested_permission: "Direct write access",
            access_type: "permanent",
            decided_by: "u_alice",
            decided_at: now,
            created_at: now,
        },
    ];

    for (const user of users) {
        await db
            .insertInto("users")
            .values(user)
            .onConflict((oc) => oc.column("id").doNothing())
            .execute();
    }

    for (const resource of resources) {
        await db
            .insertInto("resources")
            .values(resource)
            .onConflict((oc) => oc.column("id").doNothing())
            .execute();
    }

    for (const env of environments) {
        await db
            .insertInto("environments")
            .values(env)
            .onConflict((oc) => oc.column("id").doNothing())
            .execute();
    }

    for (const request of accessRequests) {
        await db
            .insertInto("access_requests")
            .values(request)
            .onConflict((oc) => oc.column("id").doNothing())
            .execute();
    }

    console.log("Seed data inserted successfully");
}

async function main() {
    console.log("Running migrations...");
    await runMigrations();
    console.log("Seeding data...");
    await seed();
    await db.destroy();
    console.log("Done!");
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
