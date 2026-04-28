import type { ElementType } from 'react';
import type { NavKey } from '../types/navigation';

interface NavigationItem {
  key: NavKey;
  label: string;
  icon: ElementType;
}

interface NavigationProps {
  items: NavigationItem[];
  activePage: NavKey;
  onNavigate: (page: NavKey) => void;
}

function Navigation({ items, activePage, onNavigate }: NavigationProps) {
  return (
    <aside className="fixed inset-x-0 bottom-0 z-20 border-t border-slate-200 bg-white p-2 lg:sticky lg:top-0 lg:inset-x-auto lg:flex lg:h-screen lg:flex-col lg:gap-8 lg:border-r lg:border-t-0 lg:px-5 lg:py-6">
      <div className="hidden items-center gap-3 p-2 lg:flex">
        <div className="grid h-11 w-11 place-items-center rounded-lg bg-brand-600 font-extrabold text-white">
          IM
        </div>
        <div>
          <strong className="block text-slate-950">Inventory</strong>
          <span className="block text-sm text-slate-500">Manager</span>
        </div>
      </div>

      <nav className="grid grid-cols-4 gap-1.5 lg:grid-cols-1 lg:gap-2" aria-label="Primary navigation">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.key;
          return (
            <button
              key={item.key}
              className={`flex w-full items-center justify-center gap-2 rounded-lg px-2 py-2.5 text-xs font-semibold transition hover:bg-brand-50 hover:text-slate-950 lg:justify-start lg:px-3.5 lg:py-3 lg:text-sm ${
                isActive ? 'bg-brand-50 text-slate-950' : 'text-slate-600'
              }`}
              type="button"
              onClick={() => onNavigate(item.key)}
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}

export default Navigation;
