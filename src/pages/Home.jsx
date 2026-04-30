import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays, LineChart, Map } from 'lucide-react';
import { destinations } from '../data/mockData';

function Home() {
  const trending = destinations.slice(0, 3);

  return (
    <>
      <section className="hero-image min-h-[calc(100vh-65px)] bg-cover bg-center">
        <div className="mx-auto flex min-h-[calc(100vh-65px)] max-w-7xl flex-col justify-center px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-3xl text-white">
            <p className="mb-4 inline-flex rounded bg-white/10 px-3 py-1 text-sm font-bold backdrop-blur">
              India-first travel planning platform
            </p>
            <h1 className="text-balance text-5xl font-extrabold leading-tight sm:text-6xl lg:text-7xl">
              Plan India like a living map, not a checklist.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/80">
              Discover famous icons and underexplored routes, turn them into day-by-day plans, and keep every rupee
              visible before the journey begins.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/explore"
                className="inline-flex items-center justify-center gap-2 rounded bg-white px-5 py-3 text-sm font-extrabold text-ink transition hover:bg-glacier"
              >
                Explore destinations <ArrowRight size={18} />
              </Link>
              <Link
                to="/plan/new"
                className="inline-flex items-center justify-center rounded border border-white/30 bg-white/10 px-5 py-3 text-sm font-extrabold text-white backdrop-blur transition hover:bg-white/20"
              >
                Start a trip plan
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { icon: Map, title: 'India discovery engine', text: 'Browse famous circuits and less explored places by region, style, and budget.' },
            { icon: CalendarDays, title: 'Itinerary timeline', text: 'Arrange trains, drives, stays, food walks, temples, treks, and local experiences.' },
            { icon: LineChart, title: 'INR budget cockpit', text: 'Track stays, transport, food, activities, and remaining budget for domestic trips.' },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded border border-black/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-[#171c1e]">
              <Icon className="text-reef" size={26} />
              <h2 className="mt-4 text-lg font-extrabold">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-ink/70 dark:text-white/70">{text}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 flex items-end justify-between gap-6">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-reef">India v1</p>
            <h2 className="mt-2 text-3xl font-extrabold">Famous and underexplored picks</h2>
          </div>
          <Link to="/explore" className="hidden text-sm font-bold text-reef hover:underline sm:inline">
            See all
          </Link>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {trending.map((destination) => (
            <Link
              key={destination.id}
              to={`/destination/${destination.id}`}
              className="group relative min-h-72 overflow-hidden rounded border border-black/10 bg-ink shadow-sm"
            >
              <img
                src={destination.image}
                alt={destination.name}
                className="absolute inset-0 h-full w-full object-cover opacity-80 transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <p className="text-sm font-semibold text-white/75">{destination.state}</p>
                <h3 className="mt-1 text-2xl font-extrabold">{destination.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

export default Home;
