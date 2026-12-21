
import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';

import './App.css';

import BottomNavigation from './components/BottomNavigation';
import HomePage, { type ProductCategory } from './pages/HomePage';
import CardsPage from './pages/CardsPage';
import ProductsPage from './pages/ProductsPage';
import CurrencyPage from './pages/CurrencyPage';
import OfficesPage from './pages/OfficesPage';
import AssistantPage from './pages/AssistantPage';

type Tab =
  | 'home'
  | 'cards'
  | 'products'
  | 'assistant'
  | 'offices'
  | 'currency';

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [productCategory, setProductCategory] =
    useState<ProductCategory>('all');

  const navigate = (tab: Tab, category?: ProductCategory) => {
    if (tab === 'products') {
      setProductCategory(category ?? 'all');
    }

    setActiveTab(tab);
  };

  const goHome = () => {
    setActiveTab('home');
    setProductCategory('all');
  };

  const getPageTitle = () => {
    switch (activeTab) {
      case 'home': return 'Главная';
      case 'cards': return 'Банковские карты';
      case 'products': return 'Продукты банка';
      case 'assistant': return 'ИИ-консультант';
      case 'offices': return 'Офисы и банкоматы';
      case 'currency': return 'Курсы валют';
    }
  };

  return (
    <div className="app-container">
      {activeTab === 'home' ? (
        <HomePage onNavigate={navigate} />
      ) : (
        <>
          {activeTab === 'assistant' || activeTab === 'offices' ? (
            <header className="app-header">
              <div className="brand">
                <div className="brand-logo">Л</div>
                <span>ЛОКО-БАНК</span>
              </div>
            </header>
          ) : null}

          <main className="app-content">
            <button
              className="global-home-button"
              onClick={goHome}
              type="button"
            >
              <ArrowLeft size={18} />
              На главную
            </button>

            {activeTab === 'cards' ? (
              <CardsPage />
            ) : activeTab === 'products' ? (
              <ProductsPage initialCategory={productCategory} />
            ) : activeTab === 'currency' ? (
              <CurrencyPage />
            ) : activeTab === 'offices' ? (
              <OfficesPage />
            ) : activeTab === 'assistant' ? (
              <AssistantPage />
            ) : (
              <div className="placeholder-card">
                <p>{getPageTitle()}</p>
                <span>Раздел находится в разработке.</span>
              </div>
            )}
          </main>
        </>
      )}

      <BottomNavigation
        activeTab={activeTab}
        onTabChange={(tab) => navigate(tab)}
      />
    </div>
  );
}

export default App;
