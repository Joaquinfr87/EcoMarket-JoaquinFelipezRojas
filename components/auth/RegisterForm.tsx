
"use client";

import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase/supabase.config";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { FormField } from "./FormField";
import { GenderDropdown } from "./GenderDropdown";
import { Label } from "@/components/ui/label";

import "react-phone-number-input/style.css";
import PhoneInput from "react-phone-number-input";
import { E164Number } from "libphonenumber-js";

import { useForm } from "@tanstack/react-form";

export function RegisterForm() {
  const router = useRouter();

  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
      nombre: "",
      apellido: "",
      telefono: "",
      direccion: "",
      genero: "Masculino",
      fecha_nacimiento: "",
      ocupacion: "",
      ci: "",
    },
    onSubmit: async ({ value }) => {
      try {
        // Normalización de datos
        const normalizedData = {
          email: value.email.toLowerCase().trim(),
          password: value.password,
          nombre: value.nombre
            .trim()
            .replace(/\s+/g, " ")
            .split(" ")
            .map(
              (word) =>
                word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
            )
            .join(" "),
          apellido: value.apellido
            .trim()
            .replace(/\s+/g, " ")
            .split(" ")
            .map(
              (word) =>
                word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
            )
            .join(" "),
          telefono: value.telefono.toString().trim(),
          direccion: value.direccion.trim().replace(/\s+/g, " "),
          genero: value.genero,
          fecha_nacimiento: value.fecha_nacimiento,
          ocupacion: value.ocupacion.trim().replace(/\s+/g, " "),
          ci: parseInt(value.ci),
        };

        // Registro en Supabase Auth
        const { error: authError } = await supabase.auth.signUp({
          email: normalizedData.email,
          password: normalizedData.password,
          options: { data: { rol: "paciente" } },
        });

        if (authError) throw authError;

        // Inserción en la tabla Paciente
        const { error: dbError } = await supabase.from("Paciente").insert({
          Nombre: normalizedData.nombre,
          Apellido: normalizedData.apellido,
          Genero: normalizedData.genero,
          Fecha_Nacimiento: normalizedData.fecha_nacimiento,
          Direccion: normalizedData.direccion,
          Ocupacion: normalizedData.ocupacion,
          Telefono: normalizedData.telefono,
          Ci: normalizedData.ci,
          Email: normalizedData.email,
        });

        if (dbError) throw dbError;

        alert("✅ Cuenta creada con éxito");
        setTimeout(() => {
          router.push("/");
        }, 1500);
      } catch (error) {
        if (error instanceof Error) {
          alert(`Error: ${error.message}`);
        } else {
          alert("Error desconocido");
        }
      }
    },
  });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        e.stopPropagation();
        form.handleSubmit();
      }}
      className="space-y-6"
    >
      {/* Email */}
      <form.Field
        name="email"
        validators={{
          onChange: ({ value }) =>
            !value
              ? "El email es requerido"
              : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
              ? "Debe ser un email válido"
              : undefined,
        }}
      >
        {(field) => (
          <div>
            <FormField
              name={field.name}
              type="email"
              label="Email"
              placeholder="johndoe@example.com"
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value)}
              required
            />
            {field.state.meta.errors && (
              <p className="text-destructive text-sm mt-1">
                {field.state.meta.errors.join(", ")}
              </p>
            )}
          </div>
        )}
      </form.Field>

      {/* Contraseña */}
      <form.Field
        name="password"
        validators={{
          onChange: ({ value }) =>
            !value
              ? "La contraseña es requerida"
              : value.length < 6
              ? "Debe tener al menos 6 caracteres"
              : undefined,
        }}
      >
        {(field) => (
          <div>
            <FormField
              name={field.name}
              type="password"
              label="Contraseña"
              placeholder="••••••••"
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value)}
              required
            />
            {field.state.meta.errors && (
              <p className="text-destructive text-sm mt-1">
                {field.state.meta.errors.join(", ")}
              </p>
            )}
          </div>
        )}
      </form.Field>

      {/* Datos personales */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Nombre */}
        <form.Field
          name="nombre"
          validators={{
            onChange: ({ value }) =>
              !value
                ? "El nombre es requerido"
                : !/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(value)
                ? "Solo letras"
                : undefined,
          }}
        >
          {(field) => (
            <div>
              <FormField
                name={field.name}
                label="Nombre"
                value={field.state.value}
                onChange={(e) => {
                  const filtered = e.target.value.replace(
                    /[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/g,
                    ""
                  );
                  field.handleChange(filtered);
                }}
                required
              />
              {field.state.meta.errors && (
                <p className="text-destructive text-sm mt-1">
                  {field.state.meta.errors.join(", ")}
                </p>
              )}
            </div>
          )}
        </form.Field>

        {/* Apellido */}
        <form.Field
          name="apellido"
          validators={{
            onChange: ({ value }) =>
              !value
                ? "El apellido es requerido"
                : !/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(value)
                ? "Solo letras"
                : undefined,
          }}
        >
          {(field) => (
            <div>
              <FormField
                name={field.name}
                label="Apellido"
                value={field.state.value}
                onChange={(e) => {
                  const filtered = e.target.value.replace(
                    /[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/g,
                    ""
                  );
                  field.handleChange(filtered);
                }}
                required
              />
              {field.state.meta.errors && (
                <p className="text-destructive text-sm mt-1">
                  {field.state.meta.errors.join(", ")}
                </p>
              )}
            </div>
          )}
        </form.Field>

        {/* Dirección */}
        <form.Field
          name="direccion"
          validators={{
            onChange: ({ value }) =>
              !value ? "La dirección es requerida" : undefined,
          }}
        >
          {(field) => (
            <div>
              <FormField
                name={field.name}
                label="Dirección"
                value={field.state.value}
                onChange={(e) => field.handleChange(e.target.value)}
                required
              />
              {field.state.meta.errors && (
                <p className="text-destructive text-sm mt-1">
                  {field.state.meta.errors.join(", ")}
                </p>
              )}
            </div>
          )}
        </form.Field>

        {/* Fecha nacimiento */}
        <form.Field
          name="fecha_nacimiento"
          validators={{
            onChange: ({ value }) =>
              !value ? "La fecha de nacimiento es requerida" : undefined,
          }}
        >
          {(field) => (
            <div>
              <FormField
                name={field.name}
                type="date"
                label="Fecha de nacimiento"
                value={field.state.value}
                onChange={(e) => field.handleChange(e.target.value)}
                required
              />
              {field.state.meta.errors && (
                <p className="text-destructive text-sm mt-1">
                  {field.state.meta.errors.join(", ")}
                </p>
              )}
            </div>
          )}
        </form.Field>
      </div>

      {/* Datos adicionales */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Género */}
        <form.Field
          name="genero"
          validators={{
            onChange: ({ value }) =>
              !value
                ? "El género es requerido"
                : !["Masculino", "Femenino", "Otro"].includes(value)
                ? "Género no válido"
                : undefined,
          }}
        >
          {(field) => (
            <div className="flex flex-col space-y-1">
              <GenderDropdown
                value={field.state.value}
                onChange={(val) => field.handleChange(val)}
              />
              {field.state.meta.errors && (
                <p className="text-destructive text-sm mt-1">
                  {field.state.meta.errors.join(", ")}
                </p>
              )}
            </div>
          )}
        </form.Field>

        {/* Teléfono */}
        <form.Field
          name="telefono"
          validators={{
            onChange: ({ value }) =>
              !value ? "El teléfono es requerido" : undefined,
          }}
        >
          {(field) => (
            <div className="flex flex-col space-y-1">
              <Label htmlFor="telefono">Teléfono</Label>
              <PhoneInput
                defaultCountry="BO"
                international
                withCountryCallingCode
                placeholder="Ej: +591 70000000"
                value={field.state.value as E164Number | undefined}
                onChange={(value) => field.handleChange(value || "")}
                className="input-phone border border-gray-300 rounded-md p-2"
              />
              {field.state.meta.errors && (
                <p className="text-destructive text-sm mt-1">
                  {field.state.meta.errors.join(", ")}
                </p>
              )}
            </div>
          )}
        </form.Field>

        {/* Ocupación */}
        <form.Field
          name="ocupacion"
          validators={{
            onChange: ({ value }) =>
              !value ? "La ocupación es requerida" : undefined,
          }}
        >
          {(field) => (
            <div>
              <FormField
                name={field.name}
                label="Ocupación"
                value={field.state.value}
                onChange={(e) => field.handleChange(e.target.value)}
                required
              />
              {field.state.meta.errors && (
                <p className="text-destructive text-sm mt-1">
                  {field.state.meta.errors.join(", ")}
                </p>
              )}
            </div>
          )}
        </form.Field>

        {/* CI */}
        <form.Field
          name="ci"
          validators={{
            onChange: ({ value }) =>
              !value
                ? "El CI es requerido"
                : !/^\d+$/.test(value)
                ? "Solo números"
                : value.length < 5
                ? "Debe tener al menos 5 dígitos"
                : undefined,
          }}
        >
          {(field) => (
            <div>
              <FormField
                name={field.name}
                type="text"
                label="CI"
                value={field.state.value}
                onChange={(e) => {
                  const numericValue = e.target.value.replace(/\D/g, "");
                  field.handleChange(numericValue);
                }}
                required
              />
              {field.state.meta.errors && (
                <p className="text-destructive text-sm mt-1">
                  {field.state.meta.errors.join(", ")}
                </p>
              )}
            </div>
          )}
        </form.Field>
      </div>

      {/* Botones */}
      <Button type="submit" className="w-full" disabled={form.state.isSubmitting}>
        {form.state.isSubmitting ? "Registrando..." : "Registrarse"}
      </Button>

      <Link href="/">
        <Button type="button" variant="outline" className="w-full mt-2">
          Volver al login
        </Button>
      </Link>
    </form>
  );
}
