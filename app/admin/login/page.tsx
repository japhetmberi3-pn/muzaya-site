import { Logo } from "@/components/site/ui";
import { DEV_ADMIN } from "@/lib/auth";
import { LoginForm } from "./form";

export const metadata = { title: "Connexion" };

export default function LoginPage() {
  const dev = process.env.NODE_ENV !== "production" && !process.env.ADMIN_EMAIL;
  return (
    <div className="flex min-h-dvh items-center justify-center bg-night p-5">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex justify-center">
          <Logo light />
        </div>
        <div className="rounded-3xl bg-ivory p-8">
          <h1 className="text-xl font-bold">Back-office</h1>
          <p className="mt-1 text-sm text-night/60">Espace réservé à l&apos;équipe MUZAYA.</p>
          <LoginForm />
          {dev && (
            <p className="mt-6 rounded-lg bg-night/5 p-3 text-xs text-night/60">
              Développement : premier compte <b>{DEV_ADMIN.email}</b> / <b>{DEV_ADMIN.password}</b> (définissez ADMIN_EMAIL et ADMIN_PASSWORD en production).
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
