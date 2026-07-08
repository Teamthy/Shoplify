export default function CreatorLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-muted/30">
      <div className="flex">
        <aside className="w-60 min-h-screen border-r border-border bg-sidebar">
          <div className="p-4">
            <span className="text-sm font-semibold">Creator Studio</span>
          </div>
        </aside>
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
