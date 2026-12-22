/** An error about the whole form. Read aloud when it appears. */
export function FormMessage({ message }: { message?: string }) {
  return (
    <div role="alert">
      {message && (
        <p className="rounded-xl border border-danger/40 bg-danger/10 px-4 py-3 text-sm font-semibold text-pretty">
          {message}
        </p>
      )}
    </div>
  );
}
