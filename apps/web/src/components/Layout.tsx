import type { ReactNode } from "react";
import { LogOut, KeyRound } from "lucide-react";
import { Button } from "@workspace/ui/components/button";
import { Badge } from "@workspace/ui/components/badge";
import { useAuth } from "@/lib/auth";

export function Layout({ children }: { children: ReactNode }) {
    const { user, logout } = useAuth();

    return (
        <div className="flex min-h-svh flex-col bg-muted/30">
            <header className="sticky top-0 z-10 border-b bg-background/95 backdrop-blur-sm supports-[backdrop-filter]:bg-background/60">
                <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-6">
                    <div className="flex items-center gap-2">
                        <KeyRound className="size-4" />
                        <span className="font-semibold tracking-tight">
                            Access Requests
                        </span>
                    </div>
                    {user && (
                        <div className="flex items-center gap-3">
                            <div className="flex items-center gap-2">
                                <div className="flex size-7 items-center justify-center rounded-full bg-primary text-xs font-medium text-primary-foreground">
                                    {user.display_name
                                        .split(" ")
                                        .map((n) => n[0])
                                        .join("")}
                                </div>
                                <div className="hidden sm:flex flex-col">
                                    <span className="text-sm font-medium leading-none">
                                        {user.display_name}
                                    </span>
                                    <span className="text-xs text-muted-foreground">
                                        {user.business_role}
                                    </span>
                                </div>
                            </div>
                            <Button
                                variant="ghost"
                                size="icon-sm"
                                onClick={logout}
                            >
                                <LogOut className="size-4" />
                            </Button>
                        </div>
                    )}
                </div>
            </header>
            <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-8">
                {children}
            </main>
        </div>
    );
}
