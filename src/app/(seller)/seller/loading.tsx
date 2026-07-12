export default function SellerDashboardLoading() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <div className="h-6 w-32 animate-pulse rounded bg-neutral-200 dark:bg-neutral-700" />
          <div className="h-4 w-48 animate-pulse rounded bg-neutral-200 dark:bg-neutral-700" />
        </div>
        <div className="h-9 w-64 animate-pulse rounded-lg bg-neutral-200 dark:bg-neutral-700" />
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="h-28 animate-pulse rounded-xl bg-neutral-200 dark:bg-neutral-700" />
        ))}
      </div>
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="h-80 animate-pulse rounded-xl bg-neutral-200 dark:bg-neutral-700 xl:col-span-2" />
        <div className="h-80 animate-pulse rounded-xl bg-neutral-200 dark:bg-neutral-700" />
      </div>
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <div className="h-96 animate-pulse rounded-xl bg-neutral-200 dark:bg-neutral-700" />
        <div className="h-96 animate-pulse rounded-xl bg-neutral-200 dark:bg-neutral-700" />
      </div>
    </div>
  )
}
