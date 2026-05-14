import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { KeyRound } from "lucide-react";
import { Button } from "@workspace/ui/components/button";
import { Input } from "@workspace/ui/components/input";
import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent,
} from "@workspace/ui/components/card";
import {
    Field,
    FieldLabel,
    FieldError,
    FieldGroup,
} from "@workspace/ui/components/field";
import { useAuth } from "@/lib/auth";

type LoginFormValues = {
    username: string;
    password: string;
};

export function LoginPage() {
    const { login } = useAuth();
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        setError,
        formState: { errors, isSubmitting },
    } = useForm<LoginFormValues>();

    async function onSubmit(data: LoginFormValues) {
        try {
            await login(data.username, data.password);
            navigate("/");
        } catch (err) {
            setError("root", {
                message: err instanceof Error ? err.message : "Login failed",
            });
        }
    }

    return (
        <div className="flex min-h-svh flex-col items-center justify-center bg-muted/30 p-6">
            <div className="flex flex-col items-center gap-6 w-full max-w-sm">
                <div className="flex items-center gap-2">
                    <KeyRound className="size-5" />
                    <span className="text-xl font-semibold tracking-tight">
                        Access Requests
                    </span>
                </div>

                <Card className="w-full">
                    <CardHeader className="text-center">
                        <CardTitle className="text-xl">Welcome back</CardTitle>
                        <CardDescription>
                            Sign in to manage access requests
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit(onSubmit)}>
                            <FieldGroup>
                                {errors.root && (
                                    <div className="rounded-md bg-destructive/10 px-3 py-2 text-center text-sm text-destructive">
                                        {errors.root.message}
                                    </div>
                                )}
                                <Field
                                    data-invalid={
                                        !!errors.username || undefined
                                    }
                                >
                                    <FieldLabel htmlFor="username">
                                        Username
                                    </FieldLabel>
                                    <Input
                                        id="username"
                                        placeholder="Enter your username"
                                        autoFocus
                                        aria-invalid={!!errors.username}
                                        {...register("username", {
                                            required: "Username is required",
                                        })}
                                    />
                                    <FieldError errors={[errors.username]} />
                                </Field>
                                <Field
                                    data-invalid={
                                        !!errors.password || undefined
                                    }
                                >
                                    <FieldLabel htmlFor="password">
                                        Password
                                    </FieldLabel>
                                    <Input
                                        id="password"
                                        type="password"
                                        placeholder="Enter your password"
                                        aria-invalid={!!errors.password}
                                        {...register("password", {
                                            required: "Password is required",
                                        })}
                                    />
                                    <FieldError errors={[errors.password]} />
                                </Field>
                                <Button
                                    type="submit"
                                    className="w-full"
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? "Signing in..." : "Sign in"}
                                </Button>
                            </FieldGroup>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
