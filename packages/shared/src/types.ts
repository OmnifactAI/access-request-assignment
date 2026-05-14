export type UserRole = "requester" | "approver" | "admin";

export type RequestStatus = "pending" | "approved" | "rejected";

export type AccessType = "permanent" | "temporary";

export type User = {
    id: string;
    username: string;
    display_name: string;
    email: string;
    role: UserRole;
    business_role: string;
    department: string;
    employment_type: string;
    created_at: string;
};

export type Resource = {
    id: string;
    name: string;
    description: string;
    created_at: string;
};

export type Environment = {
    id: string;
    name: string;
    description: string;
    created_at: string;
};

export type AccessRequest = {
    id: string;
    requester_id: string;
    resource_id: string;
    environment_id: string;
    status: RequestStatus;
    justification: string;
    requested_permission: string;
    access_type: AccessType;
    decided_by: string | null;
    decided_at: string | null;
    created_at: string;
};

export type AccessRequestWithDetails = AccessRequest & {
    requester: Pick<
        User,
        | "id"
        | "display_name"
        | "email"
        | "role"
        | "business_role"
        | "department"
        | "employment_type"
    >;
    resource: Pick<Resource, "id" | "name">;
    environment: Pick<Environment, "id" | "name">;
    decided_by_user: Pick<User, "id" | "display_name"> | null;
};

export type LoginRequest = {
    username: string;
    password: string;
};

export type LoginResponse = {
    token: string;
    user: User;
};
