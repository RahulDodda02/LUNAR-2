const columns = [
  { title: 'Services', links: ['Discover', 'Refine', 'Monitor', 'Verify'], href: '#services' },
  { title: 'Industries', links: ['Healthcare', 'Financial services', 'Government', 'Global enterprise'], href: '#industries' },
  { title: 'Company', links: ['Approach', 'Contact'], href: '#approach' },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border px-6 py-16 lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 md:flex-row md:justify-between">
        <div className="max-w-xs">
          <p className="font-display text-lg tracking-[0.4em] text-steel">LUNAR</p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Take your company to the moon with AI you can trust.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
          {columns.map((col) => (
            <div key={col.title}>
              <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">{col.title}</p>
              <ul className="mt-4 flex flex-col gap-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href={col.href} className="text-sm text-foreground transition-colors hover:text-flare">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <p className="mx-auto mt-16 max-w-7xl text-xs text-muted-foreground">
        © {new Date().getFullYear()} LUNAR. All rights reserved.
      </p>
    </footer>
  )
}
