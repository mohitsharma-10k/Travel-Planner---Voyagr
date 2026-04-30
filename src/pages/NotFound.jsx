import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <section className="mx-auto grid min-h-[70vh] max-w-3xl place-items-center px-4 py-16 text-center">
      <div>
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-reef">404</p>
        <h1 className="mt-3 text-4xl font-extrabold">This route is not on the map.</h1>
        <p className="mt-4 text-ink/70 dark:text-white/70">Head back to Explore and choose a destination with better coordinates.</p>
        <Link to="/explore" className="mt-6 inline-flex rounded bg-reef px-5 py-3 text-sm font-extrabold text-white">
          Open Explore
        </Link>
      </div>
    </section>
  );
}

export default NotFound;
