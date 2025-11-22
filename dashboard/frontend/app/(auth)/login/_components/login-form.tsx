"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { loginSchema, type LoginFormData } from "@/lib/zodSchemas";
import { signIn } from "@/server/users";

export function LoginForm() {
  const [, startTransition] = useTransition();
  const router = useRouter();

  const form = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(values: LoginFormData) {
    startTransition(async () => {
      try {
        const { success, message } = await signIn(
          values.email,
          values.password
        );
        if (success) {
          toast.success(message as string);
          router.push("/dashboard");
        } else {
          toast.error(message as string);
        }
      } catch {
        toast.error("Error al iniciar sesión");
      }
    });
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex flex-col gap-6"
      >
        <div className="flex flex-col items-center text-center">
          <h1 className="text-2xl font-bold">Bienvenido de vuelta</h1>
          <p className="text-muted-foreground text-balance">
            Inicia sesión en tu cuenta de EAFIT
          </p>
        </div>

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input type="email" placeholder="m@example.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Contraseña</FormLabel>
              <FormControl>
                <Input type="password" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" className="w-full">
          Iniciar Sesión
        </Button>

        <div className="after:border-border relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t">
          <span className="bg-card text-muted-foreground relative z-10 px-2">
            O continúa con
          </span>
        </div>

        <div className="text-center text-sm">
          ¿No tienes una cuenta?{" "}
          <a href="/signup" className="underline underline-offset-4">
            Regístrate
          </a>
        </div>
      </form>
    </Form>
  );
}
