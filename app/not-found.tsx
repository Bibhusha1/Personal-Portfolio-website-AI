import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="premium-shell flex min-h-[70vh] flex-col items-center justify-center text-center">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-brand-blue">404</p>
      <h1 className="font-heading text-4xl font-bold text-slate-950 dark:text-white">Page not found</h1>
      <p className="mt-4 max-w-xl text-slate-600 dark:text-slate-300">
        The page may have moved, but the strategy is still intact.
      </p>
      <Button asChild href="/" className="mt-8">Return home</Button>
    </section>
  );
}
