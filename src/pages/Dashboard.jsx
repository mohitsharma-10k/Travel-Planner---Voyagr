import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { CalendarDays, IndianRupee, Users } from 'lucide-react';
import { destinations } from '../data/mockData';

function Dashboard() {
  const trips = useSelector((state) => state.trips.items);

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <p className="text-sm font-bold uppercase tracking-[0.18em] text-reef">Dashboard</p>
      <h1 className="mt-2 text-4xl font-extrabold">Your India travel command center.</h1>

      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        {trips.map((trip) => {
          const destination = destinations.find((item) => item.id === trip.destinationId) || destinations[0];
          return (
            <article
              key={trip.id}
              className="overflow-hidden rounded border border-black/10 bg-white shadow-sm dark:border-white/10 dark:bg-[#171c1e]"
            >
              <img src={destination.image} alt={destination.name} className="h-56 w-full object-cover" />
              <div className="p-5">
                <p className="text-sm font-bold text-reef">{destination.name}, {destination.state}</p>
                <h2 className="mt-1 text-2xl font-extrabold">{trip.title}</h2>
                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                  <span className="flex items-center gap-2 rounded bg-[#f6f4ee] p-3 text-sm font-bold dark:bg-ink">
                    <CalendarDays size={16} /> {trip.dates}
                  </span>
                  <span className="flex items-center gap-2 rounded bg-[#f6f4ee] p-3 text-sm font-bold dark:bg-ink">
                    <Users size={16} /> {trip.travelers}
                  </span>
                  <span className="flex items-center gap-2 rounded bg-[#f6f4ee] p-3 text-sm font-bold dark:bg-ink">
                    <IndianRupee size={16} /> {trip.budget.toLocaleString()}
                  </span>
                </div>
                <div className="mt-5 flex gap-3">
                  <Link to={`/itinerary/${trip.id}`} className="rounded bg-ink px-4 py-2 text-sm font-bold text-white dark:bg-white dark:text-ink">
                    Itinerary
                  </Link>
                  <Link to={`/budget/${trip.id}`} className="rounded bg-reef px-4 py-2 text-sm font-bold text-white">
                    Budget
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default Dashboard;
