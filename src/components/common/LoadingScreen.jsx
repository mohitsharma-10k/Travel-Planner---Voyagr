import { LoaderCircle } from 'lucide-react';

function LoadingScreen() {
  return (
    <div className="grid min-h-screen place-items-center bg-[#f6f4ee] text-ink dark:bg-ink dark:text-white">
      <div className="flex items-center gap-3 rounded border border-black/10 bg-white px-4 py-3 text-sm font-semibold shadow-soft dark:border-white/10 dark:bg-white/10">
        <LoaderCircle className="animate-spin text-reef" size={18} />
        Preparing your trip
      </div>
    </div>
  );
}

export default LoadingScreen;
