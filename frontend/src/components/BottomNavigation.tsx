
import { Home, CreditCard, Package, MessageCircle, MapPin } from 'lucide-react';
import './BottomNavigation.css';

type Tab = 'home' | 'cards' | 'products' | 'assistant' | 'offices'| 'currency';

interface BottomNavigationProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

const navigationItems = [
  { id: 'home', label: 'Главная', icon: Home },
  { id: 'cards', label: 'Карты', icon: CreditCard },
  { id: 'products', label: 'Продукты', icon: Package },
  { id: 'assistant', label: 'Помощник', icon: MessageCircle },
  { id: 'offices', label: 'Офисы', icon: MapPin },
] as const;

export default function BottomNavigation({
  activeTab,
  onTabChange,
}: BottomNavigationProps) {
  return (
    <nav className="bottom-navigation">
      {navigationItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeTab === item.id;

        return (
          <button
            key={item.id}
            className={`nav-item ${isActive ? 'active' : ''}`}
            onClick={() => onTabChange(item.id)}
            type="button"
          >
            <Icon size={22} strokeWidth={isActive ? 2.5 : 1.8} />
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
