import type { ElementType } from 'react';

interface SummaryCardProps {
  label: string;
  value: string | number;
  detail: string;
  icon: ElementType;
  tone?: 'default' | 'warning' | 'success';
}

function SummaryCard({ label, value, detail, icon: Icon, tone = 'default' }: SummaryCardProps) {
  const toneClasses = {
    default: 'bg-brand-50 text-brand-600',
    warning: 'bg-orange-50 text-orange-700',
    success: 'bg-emerald-50 text-emerald-700',
  };

  return (
    <article className="flex gap-4 rounded-lg border border-slate-200 bg-white p-5 shadow-lg shadow-slate-900/5">
      <div className={`grid h-11 w-11 shrink-0 place-items-center rounded-lg ${toneClasses[tone]}`}>
        <Icon size={22} />
      </div>
      <div>
        <p className="m-0 text-sm text-slate-500">{label}</p>
        <strong className="my-1.5 block text-3xl font-bold text-slate-950">{value}</strong>
        <span className="text-sm text-slate-500">{detail}</span>
      </div>
    </article>
  );
}

export default SummaryCard;
