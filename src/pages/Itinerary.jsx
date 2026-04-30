import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useParams } from 'react-router-dom';
import { Plus, Trash2 } from 'lucide-react';
import { destinations } from '../data/mockData';
import { addActivity, deleteActivity } from '../store/tripsSlice';

function Itinerary() {
  const dispatch = useDispatch();
  const { id = 'trip-varanasi' } = useParams();
  const { itinerary, items } = useSelector((state) => state.trips);
  const [title, setTitle] = useState('');
  const trip = items.find((item) => item.id === id) || items[0];
  const destination = destinations.find((item) => item.id === trip.destinationId) || destinations[0];
  const activities = itinerary.filter((activity) => activity.tripId === trip.id);

  const addNew = () => {
    if (!title.trim()) return;
    dispatch(addActivity({ tripId: trip.id, day: 2, time: '14:00', title, place: destination.name, cost: 2500 }));
    setTitle('');
  };

  return (
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <p className="text-sm font-bold uppercase tracking-[0.18em] text-reef">Timeline</p>
      <h1 className="mt-2 text-4xl font-extrabold">{destination.name} itinerary.</h1>
      <p className="mt-3 text-ink/70 dark:text-white/70">
        {trip.title} · {destination.state} · {trip.dates}
      </p>

      <div className="mt-8 flex gap-3 rounded border border-black/10 bg-white p-3 shadow-sm dark:border-white/10 dark:bg-[#171c1e]">
        <input
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Add activity"
          className="h-11 flex-1 rounded border border-black/10 bg-[#f6f4ee] px-3 text-ink outline-none focus:border-reef dark:border-white/10 dark:bg-ink dark:text-white"
        />
        <button type="button" onClick={addNew} className="grid h-11 w-11 place-items-center rounded bg-reef text-white">
          <Plus size={18} />
        </button>
      </div>

      <div className="mt-8 space-y-4">
        {activities.length === 0 && (
          <div className="rounded border border-dashed border-black/20 bg-white p-8 text-center dark:border-white/20 dark:bg-[#171c1e]">
            <p className="font-bold">No activities yet.</p>
            <Link to="/explore" className="mt-2 inline-flex text-sm font-bold text-reef">
              Browse India destinations
            </Link>
          </div>
        )}
        {activities.map((activity) => (
          <article
            key={activity.id}
            className="grid gap-4 rounded border border-black/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#171c1e] sm:grid-cols-[90px_1fr_auto]"
          >
            <div className="text-xl font-extrabold text-reef">{activity.time}</div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-ink/50 dark:text-white/50">
                Day {activity.day}
              </p>
              <h2 className="mt-1 text-lg font-extrabold">{activity.title}</h2>
              <p className="mt-1 text-sm text-ink/60 dark:text-white/60">
                {activity.place} · INR {activity.cost.toLocaleString()}
              </p>
            </div>
            <button
              type="button"
              onClick={() => dispatch(deleteActivity(activity.id))}
              className="grid h-10 w-10 place-items-center rounded border border-black/10 text-coral dark:border-white/10"
              aria-label={`Delete ${activity.title}`}
            >
              <Trash2 size={17} />
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Itinerary;
