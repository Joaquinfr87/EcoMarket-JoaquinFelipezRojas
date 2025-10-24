"use client";

import Image from "next/image";
import { ModeToggle } from "@/components/ui/mode-toggle";
import { LoginForm } from "@/components/auth/LoginForm";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen bg-background text-foreground">
      {/* Formulario */}
      <div className="w-full md:w-1/2 flex flex-col justify-between px-8 sm:px-16 py-12">
        {/* Barra superior con toggle */}
        <div className="flex justify-end mb-6">
          <ModeToggle />
        </div>

        <div className="flex flex-1 flex-col justify-center max-w-md w-full mx-auto">
          <div>
            <h1 className="text-4xl font-bold mb-4">Bienvenido 👋</h1>
            <p className="text-muted-foreground mb-10 text-lg">
              Agenda tu primera cita.
            </p>
            <LoginForm />
          </div>
        </div>

        {/* Admin */}
        <div className="text-center mt-8">
          <Link href="/admin">
            <Button
              variant="ghost"
              className="text-muted-foreground hover:text-foreground text-sm"
            >
              Admin
            </Button>
          </Link>
          <p className="text-xs text-muted-foreground mt-4">© 2025 GearCode</p>
        </div>
      </div>

      {/* Imagen */}
      <div className="hidden md:block md:w-1/2 relative">
        {/* <Image */}
        {/*   src="https://github.com/shadcn.png" */}
        {/*   alt="Doctors" */}
        {/*   fill */}
        {/*   className="object-cover" */}
        {/* /> */}
      </div>
    </div>
  );
}
