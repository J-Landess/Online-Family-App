interface PageHeaderProps {
  title: string;
  subtitle?: string;
  right?: React.ReactNode;
}

export function PageHeader({ title, subtitle, right }: PageHeaderProps) {
  return (
    <header className="border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-3xl items-start justify-between gap-3 px-4 py-4 md:max-w-5xl">
        <div className="min-w-0">
          <h1 className="truncate text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
            {title}
          </h1>
          {subtitle ? (
            <p className="mt-1 text-sm text-slate-600 md:text-base">{subtitle}</p>
          ) : null}
        </div>
        {right ? <div className="shrink-0 pt-1">{right}</div> : null}
      </div>
    </header>
  );
}
