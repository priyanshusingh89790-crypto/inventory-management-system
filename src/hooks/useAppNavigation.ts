import { useMemo, useState } from 'react';
import type { NavKey } from '../types/navigation';

interface NavigationItem {
  key: NavKey;
  label: string;
}

export function useAppNavigation(items: NavigationItem[]) {
  const [activePage, setActivePage] = useState<NavKey>('dashboard');

  const title = useMemo(() => {
    return items.find((item) => item.key === activePage)?.label ?? 'Dashboard';
  }, [activePage, items]);

  return {
    activePage,
    setActivePage,
    title,
  };
}
