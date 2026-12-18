import { Suspense } from "react";
import { Sidebar } from "./sidebar";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="lg:flex">
      <Suspense fallback={<aside className="hidden w-64 shrink-0 bg-night lg:block" />}>
        <Sidebar />
      </Suspense>
      <main className="min-w-0 flex-1 p-5 sm:p-8 lg:p-10">
        <Suspense fallback={<p className="text-sm text-night/50">Chargement…</p>}>{children}</Suspense>
      </main>
    </div>
  );
}
