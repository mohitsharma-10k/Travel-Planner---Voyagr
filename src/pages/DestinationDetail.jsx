import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CalendarPlus, CloudSun, MapPin, Star } from 'lucide-react';
import { destinations } from '../data/mockData';
import { fetchWeather, fetchAttractions } from '../services/api';

function DestinationDetail() {
  const { id } = useParams();
  const destination = destinations.find((item) => item.id === id);

  if (!destination) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-3xl font-extrabold">Destination not found</h1>
        <Link to="/explore" className="mt-5 inline-flex rounded bg-reef px-4 py-2 font-bold text-white">
          Back to Explore
        </Link>
      </section>
    );
  }

  const [weather, setWeather] = useState({ temp: destination.temperature, description: 'Loading...' });
  const [attractions, setAttractions] = useState(destination.highlights || []);

  useEffect(() => {
    // Simulated coordinates for demo purposes
    const lat = 28.6139;
    const lon = 77.2090;

    fetchWeather(lat, lon).then((data) => {
      if (data) setWeather(data);
    });

    fetchAttractions(lat, lon).then((data) => {
      if (data && data.length > 0) setAttractions(data);
    });
  }, [destination]);

  return (
    <section>
      <div className="relative min-h-[52vh] overflow-hidden">
        <img src={destination.image} alt={destination.name} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/32 to-transparent" />
        <div className="relative mx-auto flex min-h-[52vh] max-w-7xl flex-col justify-end px-4 pb-10 pt-24 text-white sm:px-6 lg:px-8">
          <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.16em] text-white/75">
            <MapPin size={16} />
            {destination.state} · {destination.region}
          </p>
          <h1 className="mt-3 text-5xl font-extrabold">{destination.name}</h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-white/80">{destination.summary}</p>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_360px] lg:px-8">
        <div className="space-y-6">
          <div className="rounded border border-black/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-[#171c1e]">
            <h2 className="text-2xl font-extrabold">Top attractions</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {attractions.slice(0, 3).map((highlight) => (
                <div key={highlight} className="rounded bg-[#f6f4ee] p-4 font-bold dark:bg-ink">
                  {highlight}
                </div>
              ))}
            </div>
          </div>
          <div className="rounded border border-black/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-[#171c1e]">
            <h2 className="text-2xl font-extrabold">Photo gallery</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {(destination.gallery || [destination.image]).slice(0, 3).map((photo, index) => (
                <img
                  key={photo}
                  src={photo}
                  alt={`${destination.name} view ${index + 1}`}
                  onError={(event) => {
                    event.currentTarget.src = destination.image;
                  }}
                  className="aspect-[4/3] w-full rounded object-cover"
                />
              ))}
            </div>
          </div>
          <div className="rounded border border-black/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-[#171c1e]">
            <h2 className="text-2xl font-extrabold">Planning notes</h2>
            <p className="mt-3 leading-7 text-ink/70 dark:text-white/70">
              This page is designed for India-first planning: destination details, weather, nearby attractions, route
              notes, local stays, and practical budget signals. The same structure can later expand to worldwide routes.
            </p>
          </div>
        </div>

        <aside className="h-fit rounded border border-black/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-[#171c1e]">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded bg-[#f6f4ee] p-4 dark:bg-ink">
              <Star className="text-saffron" size={22} />
              <p className="mt-3 text-2xl font-extrabold">{destination.rating}</p>
              <p className="text-sm text-ink/60 dark:text-white/60">traveler rating</p>
            </div>
            <div className="rounded bg-[#f6f4ee] p-4 dark:bg-ink">
              <CloudSun className="text-coral" size={22} />
              <p className="mt-3 text-2xl font-extrabold">{weather.temp}°C</p>
              <p className="text-sm text-ink/60 dark:text-white/60">{weather.description || 'forecast preview'}</p>
            </div>
          </div>
          <Link
            to="/plan/new"
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded bg-reef px-4 py-3 text-sm font-extrabold text-white transition hover:bg-reef/90"
          >
            <CalendarPlus size={18} />
            Plan this trip
          </Link>
        </aside>
      </div>
    </section>
  );
}

export default DestinationDetail;
