export function LoadingSpinner() {
  return (
    <div className="flex min-h-[45vh] items-center justify-center" aria-label="Loading">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-slate-200 border-t-brand-blue dark:border-slate-800 dark:border-t-brand-cyan" />
    </div>
  );
}
