import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Check, ChevronRight } from 'lucide-react';
import { destinations } from '../data/mockData';
import { addTrip } from '../store/tripsSlice';

const steps = ['Destination', 'Dates', 'Travelers', 'Budget'];

const formatDateRange = (startDate, endDate) => {
  const formatter = new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  const start = formatter.format(new Date(`${startDate}T00:00:00`));
  const end = formatter.format(new Date(`${endDate}T00:00:00`));
  return `${start} - ${end}`;
};

const getTripDays = (startDate, endDate) => {
  const start = new Date(`${startDate}T00:00:00`);
  const end = new Date(`${endDate}T00:00:00`);
  const diff = Math.max(0, end - start);
  return Math.floor(diff / 86400000) + 1;
};

const formatCurrency = (value) => `INR ${Math.round(value).toLocaleString('en-IN')}`;

function TripWizard() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    destinationId: 'varanasi',
    title: 'My India Circuit',
    startDate: '2026-07-10',
    endDate: '2026-07-15',
    travelers: 2,
    budget: 65000,
  });

  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }));
  const selectedDestination = destinations.find((destination) => destination.id === form.destinationId) || destinations[0];
  const tripDays = getTripDays(form.startDate, form.endDate);
  const suggestedBudget = Math.round(selectedDestination.dailyCost * tripDays * form.travelers * 1.12);
  const leanBudget = Math.round(suggestedBudget * 0.84);
  const comfortBudget = Math.round(suggestedBudget * 1.22);
  const budgetGap = form.budget - suggestedBudget;
  const budgetStatus =
    form.budget >= comfortBudget
      ? 'Comfortable'
      : form.budget >= suggestedBudget
        ? 'Balanced'
        : form.budget >= leanBudget
          ? 'Tight but possible'
          : 'Too low';
  const budgetTone =
    budgetStatus === 'Too low'
      ? 'border-coral bg-[#fff0ea] text-[#8d301e] dark:bg-coral/10 dark:text-[#ffb39f]'
      : budgetStatus === 'Tight but possible'
        ? 'border-saffron bg-[#fff6df] text-[#7c5200] dark:bg-saffron/10 dark:text-[#ffd98a]'
        : 'border-reef bg-[#e8f6f2] text-[#075c54] dark:bg-reef/10 dark:text-[#8ee6dc]';

  const finish = () => {
    dispatch(addTrip({ ...form, dates: formatDateRange(form.startDate, form.endDate) }));
    navigate('/dashboard');
  };

  return (
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <p className="text-sm font-bold uppercase tracking-[0.18em] text-reef">Trip wizard</p>
      <h1 className="mt-2 text-4xl font-extrabold">Create an India trip plan.</h1>

      <div className="mt-8 grid gap-8 lg:grid-cols-[280px_1fr]">
        <aside className="rounded border border-black/10 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-[#171c1e]">
          {steps.map((label, index) => (
            <button
              key={label}
              type="button"
              onClick={() => setStep(index)}
              className={`mb-2 flex w-full items-center justify-between rounded px-4 py-3 text-left text-sm font-bold ${
                step === index ? 'bg-reef text-white' : 'bg-[#f6f4ee] text-ink dark:bg-ink dark:text-white'
              }`}
            >
              {label}
              {index < step ? <Check size={16} /> : <ChevronRight size={16} />}
            </button>
          ))}
        </aside>

        <div className="rounded border border-black/10 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-[#171c1e]">
          {step === 0 && (
            <div>
              <h2 className="text-2xl font-extrabold">Where are you going?</h2>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {destinations.map((destination) => (
                  <button
                    key={destination.id}
                    type="button"
                    onClick={() => update('destinationId', destination.id)}
                    className={`overflow-hidden rounded border text-left ${
                      form.destinationId === destination.id ? 'border-reef ring-2 ring-reef/30' : 'border-black/10 dark:border-white/10'
                    }`}
                  >
                    <img src={destination.image} alt={destination.name} className="h-32 w-full object-cover" />
                    <span className="block p-3">
                      <span className="block font-extrabold">{destination.name}</span>
                      <span className="text-sm font-semibold text-ink/60 dark:text-white/60">{destination.state}</span>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 1 && (
            <div>
              <h2 className="text-2xl font-extrabold">Name it and set dates.</h2>
              <label className="mt-5 block text-sm font-bold">
                Trip title
                <input
                  value={form.title}
                  onChange={(event) => update('title', event.target.value)}
                  className="mt-2 h-12 w-full rounded border border-black/10 bg-[#f6f4ee] px-3 text-ink outline-none focus:border-reef dark:border-white/10 dark:bg-ink dark:text-white"
                />
              </label>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <label className="block text-sm font-bold">
                  Start date
                  <input
                    type="date"
                    value={form.startDate}
                    max={form.endDate}
                    onChange={(event) => update('startDate', event.target.value)}
                    className="mt-2 h-12 w-full rounded border border-black/10 bg-[#f6f4ee] px-3 text-ink outline-none focus:border-reef dark:border-white/10 dark:bg-ink dark:text-white"
                  />
                </label>
                <label className="block text-sm font-bold">
                  End date
                  <input
                    type="date"
                    value={form.endDate}
                    min={form.startDate}
                    onChange={(event) => update('endDate', event.target.value)}
                    className="mt-2 h-12 w-full rounded border border-black/10 bg-[#f6f4ee] px-3 text-ink outline-none focus:border-reef dark:border-white/10 dark:bg-ink dark:text-white"
                  />
                </label>
              </div>
              <p className="mt-3 rounded bg-[#f6f4ee] px-3 py-2 text-sm font-semibold text-ink/70 dark:bg-ink dark:text-white/70">
                {formatDateRange(form.startDate, form.endDate)}
              </p>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className="text-2xl font-extrabold">Who is traveling?</h2>
              <label className="mt-5 block text-sm font-bold">
                Travelers
                <input
                  type="number"
                  min="1"
                  value={form.travelers}
                  onChange={(event) => update('travelers', Number(event.target.value))}
                  className="mt-2 h-12 w-full rounded border border-black/10 bg-[#f6f4ee] px-3 text-ink outline-none focus:border-reef dark:border-white/10 dark:bg-ink dark:text-white"
                />
              </label>
            </div>
          )}

          {step === 3 && (
            <div>
              <h2 className="text-2xl font-extrabold">Set a budget-friendly target.</h2>
              <div className="mt-5 grid gap-4 lg:grid-cols-[1fr_300px]">
                <label className="block text-sm font-bold">
                  Your budget in INR
                  <input
                    type="number"
                    min="1000"
                    value={form.budget}
                    onChange={(event) => update('budget', Number(event.target.value))}
                    className="mt-2 h-12 w-full rounded border border-black/10 bg-[#f6f4ee] px-3 text-ink outline-none focus:border-reef dark:border-white/10 dark:bg-ink dark:text-white"
                  />
                </label>
                <div className={`rounded border p-4 ${budgetTone}`}>
                  <p className="text-xs font-extrabold uppercase tracking-[0.16em]">Budget match</p>
                  <p className="mt-2 text-2xl font-extrabold">{budgetStatus}</p>
                  <p className="mt-1 text-sm font-semibold">
                    {budgetGap >= 0 ? `${formatCurrency(budgetGap)} above suggestion` : `${formatCurrency(Math.abs(budgetGap))} short`}
                  </p>
                </div>
              </div>

              <div className="mt-5 rounded border border-black/10 bg-[#f6f4ee] p-4 dark:border-white/10 dark:bg-ink">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="text-sm font-bold text-ink/60 dark:text-white/60">
                      Suggested for {selectedDestination.name} · {tripDays} days · {form.travelers} traveler
                      {form.travelers > 1 ? 's' : ''}
                    </p>
                    <p className="mt-1 text-3xl font-extrabold">{formatCurrency(suggestedBudget)}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => update('budget', suggestedBudget)}
                    className="rounded bg-reef px-4 py-2 text-sm font-extrabold text-white"
                  >
                    Use suggestion
                  </button>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {[
                    ['Lean', leanBudget],
                    ['Suggested', suggestedBudget],
                    ['Comfort', comfortBudget],
                  ].map(([label, value]) => (
                    <button
                      key={label}
                      type="button"
                      onClick={() => update('budget', value)}
                      className="rounded border border-black/10 bg-white px-3 py-3 text-left dark:border-white/10 dark:bg-[#171c1e]"
                    >
                      <span className="block text-xs font-bold uppercase tracking-[0.14em] text-reef">{label}</span>
                      <span className="mt-1 block text-lg font-extrabold">{formatCurrency(value)}</span>
                    </button>
                  ))}
                </div>
                <p className="mt-4 text-sm leading-6 text-ink/70 dark:text-white/70">
                  Estimate includes stay, local transport, food, activities, and a small buffer. This keeps the project
                  aligned with the main goal: budget-friendly India trips.
                </p>
              </div>
            </div>
          )}

          <div className="mt-8 flex justify-between gap-3">
            <button
              type="button"
              disabled={step === 0}
              onClick={() => setStep((current) => current - 1)}
              className="rounded border border-black/10 px-4 py-2 text-sm font-bold disabled:opacity-40 dark:border-white/10"
            >
              Back
            </button>
            {step < steps.length - 1 ? (
              <button
                type="button"
                onClick={() => setStep((current) => current + 1)}
                className="rounded bg-reef px-4 py-2 text-sm font-bold text-white"
              >
                Continue
              </button>
            ) : (
              <button type="button" onClick={finish} className="rounded bg-reef px-4 py-2 text-sm font-bold text-white">
                Create trip
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default TripWizard;
