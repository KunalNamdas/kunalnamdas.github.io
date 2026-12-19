/**
 * Visible ONLY in development. Marks where real business data will appear
 * once added to src/config/site.ts. Renders nothing in production builds
 * (honesty rule 1).
 */
export function DevPlaceholder({ label, className }: { label: string; className?: string }) {
  if (process.env.NODE_ENV === 'production') return null
  return (
    <div
      className={`border-warning/50 bg-warning/5 text-warning grid min-h-16 place-items-center rounded-xl border border-dashed px-4 py-3 text-center font-mono text-xs ${className ?? ''}`}
    >
      [{label}] · dev-only placeholder, hidden in production
    </div>
  )
}
