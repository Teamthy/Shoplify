export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="page-container flex h-14 items-center justify-between">
          <span className="text-lg font-bold tracking-tight">Teamart</span>
          <nav className="flex items-center gap-4 text-sm text-muted-foreground">
            <a href="/" className="hover:text-foreground transition-colors">Home</a>
            <a href="/products" className="hover:text-foreground transition-colors">Products</a>
            <a href="/livestreams" className="hover:text-foreground transition-colors">Live</a>
          </nav>
        </div>
      </header>
      <main>{children}</main>
    </div>
  );
}
