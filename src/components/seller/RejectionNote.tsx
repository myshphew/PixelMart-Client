/** Why an admin rejected the product. */
export function RejectionNote({ reason }: { reason: string | null }) {
  if (!reason) return null;
  return (
    <div className="rounded-xl border border-danger/40 bg-danger/10 px-4 py-3 text-sm">
      <p className="font-semibold">Why it was rejected</p>
      <p className="mt-1 whitespace-pre-line text-pretty wrap-anywhere">
        {reason}
      </p>
    </div>
  );
}
