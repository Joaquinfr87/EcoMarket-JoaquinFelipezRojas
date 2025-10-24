"use client";

import { ModeToggle } from "@/components/ui/mode-toggle";
import { RegisterForm } from "@/components/auth/RegisterForm";

export default function RegistroPacientePage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4 py-10">
      <div className="absolute top-4 right-4">
        <ModeToggle />
      </div>
      <div className="w-full max-w-3xl bg-card text-card-foreground rounded-2xl shadow-lg p-8 border border-border">
        <h1 className="text-3xl font-bold mb-2 text-center">Crear cuenta</h1>
        <p className="text-muted-foreground text-center mb-8">
          Regístrate
        </p>
        <RegisterForm />
        <p className="text-xs text-muted-foreground text-center mt-6">
          © 2025 GearCode
        </p>
      </div>
    </div>
  );
}
