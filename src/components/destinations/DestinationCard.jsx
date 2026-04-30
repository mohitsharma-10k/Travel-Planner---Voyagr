import { Link } from 'react-router-dom';
import { MapPin, Star, ThermometerSun } from 'lucide-react';

function DestinationCard({ destination }) {
  return (
    <article className="group overflow-hidden rounded border border-black/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-soft dark:border-white/10 dark:bg-[#171c1e]">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={destination.image}
          alt={`${destination.name}, ${destination.state}`}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/78 to-transparent p-4 text-white">
          <div className="flex items-center justify-between gap-3">
            <span className="rounded bg-white/20 px-2.5 py-1 text-xs font-bold backdrop-blur">
              {destination.style}
            </span>
            <span className="flex items-center gap-1 text-sm font-bold">
              <Star size={15} fill="currentColor" />
              {destination.rating}
            </span>
          </div>
        </div>
      </div>
      <div className="space-y-4 p-5">
        <div>
          <h2 className="text-xl font-extrabold">{destination.name}</h2>
          <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-ink/60 dark:text-white/60">
            <MapPin size={15} />
            {destination.state} · {destination.region}
          </p>
        </div>
        <p className="min-h-12 text-sm leading-6 text-ink/70 dark:text-white/70">{destination.summary}</p>
        <div className="flex flex-wrap gap-2">
          <span className="rounded bg-glacier/35 px-2.5 py-1 text-xs font-bold text-[#14536f]">
            {destination.days} days
          </span>
          <span className="rounded bg-[#f8e3bc] px-2.5 py-1 text-xs font-bold text-[#8a5600]">
            {destination.budget}
          </span>
          <span className="rounded bg-[#e9e4ff] px-2.5 py-1 text-xs font-bold text-[#443392]">
            {destination.vibe}
          </span>
          <span className="rounded bg-[#f7d7cc] px-2.5 py-1 text-xs font-bold text-[#8d301e]">
            <ThermometerSun className="mr-1 inline" size={13} />
            {destination.temperature}°C
          </span>
        </div>
        <Link
          to={`/destination/${destination.id}`}
          className="inline-flex w-full items-center justify-center rounded bg-ink px-4 py-2.5 text-sm font-bold text-white transition hover:bg-reef dark:bg-white dark:text-ink dark:hover:bg-glacier"
        >
          View destination
        </Link>
      </div>
    </article>
  );
}

export default DestinationCard;
