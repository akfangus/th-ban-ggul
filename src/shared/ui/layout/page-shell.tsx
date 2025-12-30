import type { ReactNode } from "react";

export interface PageShellProps {
  title: string;
  description?: string;
  children: ReactNode;
}

export function PageShell(props: PageShellProps): JSX.Element {
  const { title, description, children } = props;

  return (
    <div className="min-h-dvh bg-gray-50">
      <div className="mx-auto w-full max-w-5xl px-4 py-8">
        <header className="mb-6 space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight text-gray-900">
            {title}
          </h1>
          {description ? (
            <p className="text-sm text-gray-600">{description}</p>
          ) : null}
        </header>

        <main>{children}</main>
      </div>
    </div>
  );
}


