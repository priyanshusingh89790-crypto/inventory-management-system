import { BarChart3, Boxes, PackageSearch, UserRound } from 'lucide-react';
import Header from './components/Header';
import Navigation from './components/Navigation';
import { useAppNavigation } from './hooks/useAppNavigation';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import Stock from './pages/Stock';
import Profile from './pages/Profile';
import type { NavKey } from './types/navigation';

const navItems = [
  { key: 'dashboard', label: 'Dashboard', icon: BarChart3 },
  { key: 'products', label: 'Products', icon: Boxes },
  { key: 'stock', label: 'Search', icon: PackageSearch },
  { key: 'profile', label: 'Profile', icon: UserRound },
] satisfies Array<{ key: NavKey; label: string; icon: React.ElementType }>;

function App() {
  const { activePage, setActivePage, title } = useAppNavigation(navItems);

  return (
    <div className="grid min-h-screen grid-cols-1 pb-20 lg:grid-cols-[260px_1fr] lg:pb-0">
      <Navigation items={navItems} activePage={activePage} onNavigate={setActivePage} />
      <main className="w-full max-w-7xl px-5 py-6 sm:px-7 lg:px-8">
        <Header title={title} />
        {activePage === 'dashboard' && <Dashboard onNavigate={setActivePage} />}
        {activePage === 'products' && <Products />}
        {activePage === 'stock' && <Stock />}
        {activePage === 'profile' && <Profile />}
      </main>
    </div>
  );
}

export default App;
