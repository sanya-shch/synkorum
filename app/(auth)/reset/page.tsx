"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import * as z from "zod";
import { Mail } from "lucide-react";
import { AuthCard, AuthShell } from "@/components/auth/auth-shell";
import { ResetSchema } from "@/schemas";

export default function ResetPage() {
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState<string | null>(null);

  const form = useForm<z.infer<typeof ResetSchema>>({
    resolver: zodResolver(ResetSchema),
    defaultValues: { email: "" },
  });

  const onSubmit = (values: z.infer<typeof ResetSchema>) => {
    setMessage(null);
    startTransition(async () => {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      setMessage(data.success ?? data.error);
    });
  };

  return (
    <AuthShell
      tagline="A shared canvas for better thinking"
      footer="Secure access to your collaborative workspace"
    >
      <AuthCard
        icon={Mail}
        title="Reset your password"
        description="Enter your email and we will send you a reset link."
      >
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3">
          <input
            {...form.register("email")}
            placeholder="Email"
            type="email"
            disabled={isPending}
            className="h-12 w-full rounded-xl border bg-card px-4 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          />

          {message && <p className="text-sm">{message}</p>}

          <button
            type="submit"
            disabled={isPending}
            className="h-12 w-full cursor-pointer rounded-xl bg-primary font-semibold text-primary-foreground disabled:opacity-60"
          >
            Send a letter
          </button>
        </form>

        <p className="mt-6 text-sm text-center text-muted-foreground">
          Remembered your password?{" "}
          <Link href="/login" className="font-medium text-primary hover:underline">
            Log in
          </Link>
        </p>
      </AuthCard>
    </AuthShell>
  );
}
