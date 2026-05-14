import SQLite from "better-sqlite3";
import { Kysely, SqliteDialect, type Generated } from "kysely";

type Database = {
    users: {
        id: string;
        username: string;
        password_hash: string;
        role: string;
        display_name: string;
        email: string;
        business_role: string;
        department: string;
        employment_type: string;
        created_at: Generated<string>;
    };
    resources: {
        id: string;
        name: string;
        description: string;
        created_at: Generated<string>;
    };
    environments: {
        id: string;
        name: string;
        description: string;
        created_at: Generated<string>;
    };
    access_requests: {
        id: string;
        requester_id: string;
        resource_id: string;
        environment_id: string;
        status: string;
        justification: string;
        requested_permission: string;
        access_type: string;
        decided_by: string | null;
        decided_at: string | null;
        created_at: string;
    };
};

const dialect = new SqliteDialect({
    database: new SQLite("access-requests.db"),
});

export const db = new Kysely<Database>({ dialect });

export type { Database };
