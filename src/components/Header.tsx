import { Search } from 'lucide-react';

interface HeaderProps {
  title: string;
}

function Header({ title }: HeaderProps) {
  return (
    <header className="mb-6 flex w-full flex-col bg-white shadow-lg shadow-slate-900/5 rounded-lg p-5"  >
        <p className="mb-1 text-xs font-extrabold uppercase text-brand-600">Inventory</p>
        <h1 className="text-3xl font-bold text-slate-950 sm:text-4xl">{title}</h1>
    </header>
  );
}

export default Header;
