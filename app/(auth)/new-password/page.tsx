"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter, useSearchParams } from "next/navigation";
import * as z from "zod";
import { KeyRound } from "lucide-react";
import { AuthCard, AuthShell } from "@/components/auth/auth-shell";
import { NewPasswordSchema } from "@/schemas";

export default function NewPasswordPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState<{ type: "error" | "success"; text: string } | null>(null);

  const form = useForm<z.infer<typeof NewPasswordSchema>>({
    resolver: zodResolver(NewPasswordSchema),
    defaultValues: { password: "" },
  });

  const onSubmit = (values: z.infer<typeof NewPasswordSchema>) => {
    if (!token) {
      setMessage({ type: "error", text: "Missing token in link" });
      return;
    }

    setMessage(null);
    startTransition(async () => {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, token }),
      });
      const data = await res.json();

      if (data.error) {
        setMessage({ type: "error", text: data.error });
        return;
      }

      setMessage({ type: "success", text: data.success });
      setTimeout(() => router.push("/login"), 1500);
    });
  };

  return (
    <AuthShell
      tagline="A shared canvas for better thinking"
      footer="Secure access to your collaborative workspace"
    >
      <AuthCard
        icon={KeyRound}
        title="Choose a new password"
        description="Use 8 or more characters."
      >
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3">
          <input
            {...form.register("password")}
            placeholder="New password"
            type="password"
            disabled={isPending}
            className="h-12 w-full rounded-xl border bg-card px-4 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          />

          {message && (
            <p className={message.type === "error" ? "text-red-600" : "text-green-600"}>
              {message.text}
            </p>
          )}

          <button
            type="submit"
            disabled={isPending}
            className="h-12 w-full cursor-pointer rounded-xl bg-primary font-semibold text-primary-foreground disabled:opacity-60"
          >
            Save password
          </button>
        </form>
      </AuthCard>
    </AuthShell>
  );
}
