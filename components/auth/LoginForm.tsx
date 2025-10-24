"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase/supabase.config";
import { Button } from "@/components/ui/button";
import { FormField } from "./FormField";
import Link from "next/link";
import { useRouter } from "next/navigation";

export function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError(error.message);
    } else {
      console.log("Sesión iniciada:", data);
      router.push("/dashboard");
    }

    setLoading(false);
  };

  return (
    <form onSubmit={handleLogin} className="space-y-6">
      <FormField
        name="email"
        type="email"
        label="Email"
        placeholder="johndoe@example.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <FormField
        name="password"
        type="password"
        label="Contraseña"
        placeholder="••••••••"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      {error && <p className="text-destructive text-sm">{error}</p>}

      <Button type="submit" className="w-full mt-4" disabled={loading}>
        {loading ? "Iniciando sesión..." : "Comenzar"}
      </Button>

      <div className="mt-6 text-center">
        <p className="text-sm text-muted-foreground">¿No tienes una cuenta?</p>
        <Link href="/register">
          <Button variant="secondary" className="mt-2 w-full">
            Crear cuenta
          </Button>
        </Link>
      </div>
    </form>
  );
}
