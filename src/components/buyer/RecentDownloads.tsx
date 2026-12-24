import { cardClass } from "@/components/dashboard/styles";
import { DownloadButton } from "@/components/orders/DownloadButton";
import { formatLocalDateTime } from "@/lib/format";
import type { RecentDownload } from "@/types/buyer";

export function RecentDownloads({
  downloads,
}: {
  downloads: RecentDownload[];
}) {
  return (
    <section
      aria-labelledby="recent-downloads"
      className={cardClass}
    >
      <h2 id="recent-downloads" className="font-semibold">
        Recent downloads
      </h2>
      {downloads.length === 0 ? (
        <p className="py-10 text-center text-pretty text-muted">
          Nothing downloaded yet. Open a purchase to get your files.
        </p>
      ) : (
        <ul className="mt-2 divide-y divide-border">
          {downloads.map(({ orderId, productId, name, downloadedAt }) => (
            <li
              key={orderId + productId}
              className="flex items-center justify-between gap-4 py-3 last:pb-0"
            >
              <div className="min-w-0">
                <p className="text-sm font-semibold wrap-anywhere">{name}</p>
                <p className="text-sm text-muted">
                  {formatLocalDateTime(downloadedAt)}
                </p>
              </div>
              <DownloadButton
                orderId={orderId}
                productId={productId}
                productName={name}
                size="sm"
                className="shrink-0"
              />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
