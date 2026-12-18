import { Wallet } from 'lucide-react';

export default function Logo({ size = 'md' }) {
  const iconBox = size === 'sm' ? 'h-8 w-8 rounded-lg' : 'h-9 w-9 rounded-xl';
  const textClass = size === 'sm' ? 'text-lg' : 'text-xl';

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div
        className={`${iconBox} bg-gradient-to-br from-violet-500 via-violet-600 to-emerald-500 flex items-center justify-center shadow-lg shadow-violet-500/25`}
      >
        <Wallet className="h-5 w-5 text-white" />
      </div>
      <span className={`${textClass} font-bold tracking-tight text-slate-900 dark:text-white`}>
        Penny<span className="text-violet-500">wise</span>
      </span>
    </div>
  );
}
