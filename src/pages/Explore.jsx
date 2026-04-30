import { useState, useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Search } from 'lucide-react';
import DestinationCard from '../components/destinations/DestinationCard';
import { setQuery, setRegion, setSort, setStyle, setVibe } from '../store/destinationsSlice';

function Explore() {
  const dispatch = useDispatch();
  const { items, query, region, style, vibe, sort } = useSelector((state) => state.destinations);
  const [localQuery, setLocalQuery] = useState(query);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      dispatch(setQuery(localQuery));
    }, 500);
    return () => clearTimeout(timeoutId);
  }, [localQuery, dispatch]);

  const regions = ['All', ...new Set(items.map((item) => item.region))];
  const styles = ['All', ...new Set(items.map((item) => item.style))];
  const vibes = ['All', ...new Set(items.map((item) => item.vibe))];

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return items
      .filter((item) => {
        const matchesQuery = [item.name, item.state, item.region, item.style, item.vibe, item.summary]
          .join(' ')
          .toLowerCase()
          .includes(normalized);
        const matchesRegion = region === 'All' || item.region === region;
        const matchesStyle = style === 'All' || item.style === style;
        const matchesVibe = vibe === 'All' || item.vibe === vibe;
        return matchesQuery && matchesRegion && matchesStyle && matchesVibe;
      })
      .sort((a, b) => {
        if (sort === 'days') return a.days - b.days;
        if (sort === 'temperature') return b.temperature - a.temperature;
        return b.rating - a.rating;
      });
  }, [items, query, region, sort, style, vibe]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-reef">Explore</p>
          <h1 className="mt-2 text-4xl font-extrabold">Find your India route.</h1>
          <p className="mt-3 max-w-2xl text-ink/70 dark:text-white/70">
            Search famous places and underexplored destinations across India. This v1 keeps the scope focused while the
            app architecture stays ready for worldwide expansion.
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-3 rounded border border-black/10 bg-white p-3 shadow-sm dark:border-white/10 dark:bg-[#171c1e] lg:grid-cols-[1fr_160px_160px_160px_160px]">
        <label className="relative block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-ink/40 dark:text-white/40" size={18} />
          <input
            value={localQuery}
            onChange={(event) => setLocalQuery(event.target.value)}
            placeholder="Search Varanasi, Spiti, coastal, heritage..."
            className="h-12 w-full rounded border border-black/10 bg-[#f6f4ee] pl-10 pr-3 text-sm font-semibold text-ink outline-none focus:border-reef dark:border-white/10 dark:bg-ink dark:text-white"
          />
        </label>
        <select
          value={region}
          onChange={(event) => dispatch(setRegion(event.target.value))}
          className="h-12 rounded border border-black/10 bg-[#f6f4ee] px-3 text-sm font-bold text-ink outline-none focus:border-reef dark:border-white/10 dark:bg-ink dark:text-white"
        >
          {regions.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
        <select
          value={style}
          onChange={(event) => dispatch(setStyle(event.target.value))}
          className="h-12 rounded border border-black/10 bg-[#f6f4ee] px-3 text-sm font-bold text-ink outline-none focus:border-reef dark:border-white/10 dark:bg-ink dark:text-white"
        >
          {styles.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
        <select
          value={vibe}
          onChange={(event) => dispatch(setVibe(event.target.value))}
          className="h-12 rounded border border-black/10 bg-[#f6f4ee] px-3 text-sm font-bold text-ink outline-none focus:border-reef dark:border-white/10 dark:bg-ink dark:text-white"
        >
          {vibes.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
        <select
          value={sort}
          onChange={(event) => dispatch(setSort(event.target.value))}
          className="h-12 rounded border border-black/10 bg-[#f6f4ee] px-3 text-sm font-bold text-ink outline-none focus:border-reef dark:border-white/10 dark:bg-ink dark:text-white"
        >
          <option value="rating">Top rated</option>
          <option value="days">Shortest trip</option>
          <option value="temperature">Warmest</option>
        </select>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((destination) => (
          <DestinationCard key={destination.id} destination={destination} />
        ))}
      </div>
    </section>
  );
}

export default Explore;
