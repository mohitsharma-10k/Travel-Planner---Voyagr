import { isRouteErrorResponse, Link, useRouteError } from 'react-router-dom';
import { AlertTriangle } from 'lucide-react';

function ErrorBoundary() {
  const error = useRouteError();
  const message = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : 'Something interrupted the route.';

  return (
    <div className="grid min-h-screen place-items-center bg-[#f6f4ee] p-6 text-ink dark:bg-ink dark:text-white">
      <section className="max-w-md rounded border border-black/10 bg-white p-8 shadow-soft dark:border-white/10 dark:bg-white/10">
        <AlertTriangle className="mb-4 text-coral" size={36} />
        <h1 className="text-2xl font-bold">Voyagr hit turbulence</h1>
        <p className="mt-3 text-ink/70 dark:text-white/70">{message}</p>
        <Link
          to="/"
          className="mt-6 inline-flex rounded bg-reef px-4 py-2 text-sm font-bold text-white transition hover:bg-reef/90"
        >
          Return home
        </Link>
      </section>
    </div>
  );
}

export default ErrorBoundary;
