import { useQuery } from "@tanstack/react-query";
import {
    Plus,
    KeyRound,
    User,
    Database,
    Server,
    FileText,
    CheckCircle,
    XCircle,
    CircleDashed,
    ShieldCheck,
} from "lucide-react";
import type {
    AccessRequestWithDetails,
    RequestStatus,
} from "@access-request-assignment/shared";
import { Button } from "@workspace/ui/components/button";
import { Badge } from "@workspace/ui/components/badge";
import { Card } from "@workspace/ui/components/card";
import { Separator } from "@workspace/ui/components/separator";
import { apiFetch } from "@/lib/api";

const STATUS_CONFIG: Record<
    RequestStatus,
    {
        variant: "default" | "secondary" | "destructive" | "outline";
        icon: typeof CheckCircle;
        label: string;
    }
> = {
    pending: { variant: "outline", icon: CircleDashed, label: "Pending" },
    approved: { variant: "default", icon: CheckCircle, label: "Approved" },
    rejected: { variant: "destructive", icon: XCircle, label: "Rejected" },
};

const RESOURCE_ICONS: Record<string, typeof Database> = {
    GitHub: Server,
    Datadog: ShieldCheck,
    Salesforce: FileText,
    "Production Database": Database,
    "Admin Console": ShieldCheck,
};

function formatAccessType(accessType: string): string {
    return accessType === "permanent" ? "Permanent" : "Temporary";
}

function formatRelativeTime(dateString: string): string {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 1) return "just now";
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${diffDays}d ago`;
}

function RequestCard({ request }: { request: AccessRequestWithDetails }) {
    const statusConfig = STATUS_CONFIG[request.status as RequestStatus];
    const StatusIcon = statusConfig.icon;
    const ResourceIcon = RESOURCE_ICONS[request.resource.name] ?? Database;

    return (
        <Card className="gap-0 py-0 transition-shadow hover:shadow-md">
            <div className="flex items-start gap-4 p-4">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted">
                    <ResourceIcon className="size-5 text-muted-foreground" />
                </div>

                <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                                <span className="font-medium">
                                    {request.resource.name}
                                </span>
                                <span className="text-muted-foreground">/</span>
                                <span className="text-muted-foreground">
                                    {request.environment.name}
                                </span>
                            </div>
                            <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                                {request.justification}
                            </p>
                        </div>
                        <Badge
                            variant={statusConfig.variant}
                            className="shrink-0"
                        >
                            <StatusIcon className="size-3" />
                            {statusConfig.label}
                        </Badge>
                    </div>
                </div>
            </div>

            <Separator />

            <div className="flex items-center gap-4 px-4 py-2.5 text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5">
                    <User className="size-3" />
                    {request.requester.display_name} ·{" "}
                    {request.requester.business_role}
                </span>
                <span className="flex items-center gap-1.5">
                    <KeyRound className="size-3" />
                    {request.requested_permission}
                </span>
                <span>{formatAccessType(request.access_type)}</span>
                <span className="hidden sm:inline">
                    {request.requester.department}
                </span>
                <span className="ml-auto">
                    {formatRelativeTime(request.created_at)}
                </span>
                {request.decided_by_user && (
                    <>
                        <span className="text-border">·</span>
                        <span>
                            {request.status === "approved"
                                ? "Approved"
                                : "Rejected"}{" "}
                            by {request.decided_by_user.display_name}
                        </span>
                    </>
                )}
            </div>
        </Card>
    );
}

export function DashboardPage() {
    const { data: requests, isLoading } = useQuery({
        queryKey: ["access-requests"],
        queryFn: () =>
            apiFetch<AccessRequestWithDetails[]>("/api/access-requests"),
    });

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-semibold tracking-tight">
                        Access Requests
                    </h1>
                    <p className="text-sm text-muted-foreground mt-1">
                        Review permanent access requests for systems, tools, and
                        environments.
                    </p>
                </div>
                <Button disabled>
                    <Plus className="size-4" />
                    Request Access
                </Button>
            </div>

            {isLoading ? (
                <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
                    <div className="size-6 animate-spin rounded-full border-2 border-current border-t-transparent" />
                    <p className="mt-3 text-sm">Loading requests...</p>
                </div>
            ) : !requests?.length ? (
                <Card className="flex flex-col items-center justify-center py-16">
                    <div className="flex size-12 items-center justify-center rounded-full bg-muted">
                        <Database className="size-6 text-muted-foreground" />
                    </div>
                    <p className="mt-4 font-medium">No access requests</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                        There are no access requests to display yet.
                    </p>
                </Card>
            ) : (
                <div className="space-y-3">
                    {requests.map((request) => (
                        <RequestCard key={request.id} request={request} />
                    ))}
                </div>
            )}
        </div>
    );
}
