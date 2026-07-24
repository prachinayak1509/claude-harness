export function EmptyState({ title, body }: { title: string; body: string }) {
  return (
    <div className="text-center py-16 font-body">
      <p className="text-xl font-semibold mb-2">{title}</p>
      <p className="text-[var(--color-brown)]/70">{body}</p>
    </div>
  );
}

export function LoadingState({ label }: { label: string }) {
  return (
    <div role="status" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 animate-pulse py-8">
      {[0, 1, 2].map((i) => (
        <div key={i} className="rounded-lg bg-[var(--color-brown)]/10 h-56" />
      ))}
      <span className="sr-only">{label}</span>
    </div>
  );
}

export function ErrorState({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div role="alert" className="text-center py-16 font-body">
      <p className="text-lg font-semibold text-red-800 mb-2">{message}</p>
      <button
        onClick={onRetry}
        className="mt-2 px-4 py-2 rounded-md bg-[var(--color-terracotta)] text-white hover:opacity-90"
      >
        Try again
      </button>
    </div>
  );
}
