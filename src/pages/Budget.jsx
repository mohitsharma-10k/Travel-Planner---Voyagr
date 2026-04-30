import { useMemo, useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { Plus, Trash2 } from 'lucide-react';
import BudgetChart from '../components/charts/BudgetChart';
import { destinations } from '../data/mockData';
import { addExpense, deleteExpense } from '../store/tripsSlice';
import { fetchExchangeRates } from '../services/api';

function Budget() {
  const dispatch = useDispatch();
  const { id = 'trip-varanasi' } = useParams();
  const { expenses: allExpenses, items } = useSelector((state) => state.trips);
  const [label, setLabel] = useState('');
  const [amount, setAmount] = useState(3500);
  const [currency, setCurrency] = useState('INR');
  const [rates, setRates] = useState({ INR: 1 });
  const trip = items.find((item) => item.id === id) || items[0];
  const destination = destinations.find((item) => item.id === trip.destinationId) || destinations[0];
  const expenses = allExpenses.filter((expense) => expense.tripId === trip.id);

  useEffect(() => {
    fetchExchangeRates('INR').then((data) => {
      if (data) setRates(data);
    });
  }, []);

  const formatCurrency = (val) => {
    const converted = currency === 'INR' || !rates[currency] ? val : val * rates[currency];
    return `${currency} ${Math.round(converted).toLocaleString()}`;
  };

  const chartData = useMemo(() => {
    const totals = expenses.reduce((acc, expense) => {
      acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
      return acc;
    }, {});
    return Object.entries(totals).map(([name, value]) => ({ name, value }));
  }, [expenses]);

  const spent = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const remaining = trip.budget - spent;

  const addNew = () => {
    if (!label.trim()) return;
    dispatch(addExpense({ tripId: trip.id, label, category: 'Activities', amount: Number(amount) }));
    setLabel('');
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <p className="text-sm font-bold uppercase tracking-[0.18em] text-reef">Budget</p>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mt-2">
        <h1 className="text-4xl font-extrabold">{destination.name} budget cockpit.</h1>
        <select
          value={currency}
          onChange={(event) => setCurrency(event.target.value)}
          className="h-10 rounded border border-black/10 bg-[#f6f4ee] px-3 text-sm font-bold text-ink outline-none focus:border-reef dark:border-white/10 dark:bg-ink dark:text-white"
        >
          {Object.keys(rates).map((cur) => (
            <option key={cur} value={cur}>{cur}</option>
          ))}
        </select>
      </div>
      <p className="mt-3 text-ink/70 dark:text-white/70">
        Expense planning for {trip.title} in {destination.state}.
      </p>

      <div className="mt-8 grid gap-5 lg:grid-cols-[1fr_380px]">
        <div className="rounded border border-black/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#171c1e]">
          <div className="grid gap-3 sm:grid-cols-[1fr_160px_44px]">
            <input
              value={label}
              onChange={(event) => setLabel(event.target.value)}
              placeholder="Expense label"
              className="h-11 rounded border border-black/10 bg-[#f6f4ee] px-3 text-ink outline-none focus:border-reef dark:border-white/10 dark:bg-ink dark:text-white"
            />
            <input
              type="number"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
              className="h-11 rounded border border-black/10 bg-[#f6f4ee] px-3 text-ink outline-none focus:border-reef dark:border-white/10 dark:bg-ink dark:text-white"
            />
            <button type="button" onClick={addNew} className="grid h-11 place-items-center rounded bg-reef text-white">
              <Plus size={18} />
            </button>
          </div>

          <div className="mt-6 divide-y divide-black/10 dark:divide-white/10">
            {expenses.map((expense) => (
              <div key={expense.id} className="flex items-center justify-between gap-4 py-4">
                <div>
                  <h2 className="font-extrabold">{expense.label}</h2>
                  <p className="text-sm text-ink/60 dark:text-white/60">{expense.category}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-bold">{formatCurrency(expense.amount)}</span>
                  <button
                    type="button"
                    onClick={() => dispatch(deleteExpense(expense.id))}
                    className="grid h-9 w-9 place-items-center rounded border border-black/10 text-coral dark:border-white/10"
                    aria-label={`Delete ${expense.label}`}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <aside className="rounded border border-black/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#171c1e]">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded bg-[#f6f4ee] p-4 dark:bg-ink">
              <p className="text-sm text-ink/60 dark:text-white/60">Spent</p>
              <p className="mt-1 text-2xl font-extrabold">{formatCurrency(spent)}</p>
            </div>
            <div className="rounded bg-[#f6f4ee] p-4 dark:bg-ink">
              <p className="text-sm text-ink/60 dark:text-white/60">Remaining</p>
              <p className="mt-1 text-2xl font-extrabold">{formatCurrency(remaining)}</p>
            </div>
          </div>
          <BudgetChart data={chartData} />
        </aside>
      </div>
    </section>
  );
}

export default Budget;
