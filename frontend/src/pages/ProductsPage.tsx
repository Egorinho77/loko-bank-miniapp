
import { useState, useEffect } from 'react';
import {
  PiggyBank,
  Wallet,
  Landmark,
  Car,
  Home,
  RefreshCw,
  ArrowRight,
} from 'lucide-react';

import SavingsMinPage from './products/SavingsMinPage';
import SavingsDailyPage from './products/SavingsDailyPage';
import FormulaLokoPage from './products/FormulaLokoPage';
import NewMoneyPage from './products/NewMoneyPage';
import LokoDepositPage from './products/LokoDepositPage';
import CashLoanPage from './products/CashLoanPage';
import CarPledgePage from './products/CarPledgePage';
import PropertyPledgePage from './products/PropertyPledgePage';
import MortgagePage from './products/MortgagePage';
import RefinancingPage from './products/RefinancingPage';
import AutoLoanPage from './products/AutoLoanPage';

import './ProductsPage.css';

type Category = 'all' | 'savings' | 'credits';

interface ProductsPageProps {
  initialCategory?: Category;
}

const productItems = [
  { id: 'savings-min', name: 'Локо-Счёт Плюс', subtitle: 'На минимальный остаток', category: 'savings', icon: PiggyBank },
  { id: 'savings-daily', name: 'Локо-Счёт Плюс', subtitle: 'На ежедневный остаток', category: 'savings', icon: PiggyBank },
  { id: 'formula-loko', name: 'Формула Локо', subtitle: 'Срочный вклад', category: 'savings', icon: Landmark },
  { id: 'new-money', name: 'Новые деньги', subtitle: 'Вклад для новых средств', category: 'savings', icon: Landmark },
  { id: 'loko-deposit', name: 'Локо-Вклад', subtitle: 'Вклад с выбором выплаты процентов', category: 'savings', icon: Landmark },
  { id: 'cash-loan', name: 'Кредит наличными', subtitle: 'На любые цели', category: 'credits', icon: Wallet },
  { id: 'car-pledge', name: 'Кредит под залог автомобиля', subtitle: 'До 10 млн ₽', category: 'credits', icon: Car },
  { id: 'property-pledge', name: 'Кредит под залог недвижимости', subtitle: 'До 30 млн ₽', category: 'credits', icon: Home },
  { id: 'mortgage', name: 'Ипотека', subtitle: 'На покупку недвижимости', category: 'credits', icon: Home },
  { id: 'refinancing', name: 'Рефинансирование', subtitle: 'Объединение кредитов', category: 'credits', icon: RefreshCw },
  { id: 'auto-loan', name: 'Автокредит', subtitle: 'На покупку автомобиля', category: 'credits', icon: Car },
] as const;

const detailPages = {
  'savings-min': SavingsMinPage,
  'savings-daily': SavingsDailyPage,
  'formula-loko': FormulaLokoPage,
  'new-money': NewMoneyPage,
  'loko-deposit': LokoDepositPage,
  'cash-loan': CashLoanPage,
  'car-pledge': CarPledgePage,
  'property-pledge': PropertyPledgePage,
  mortgage: MortgagePage,
  refinancing: RefinancingPage,
  'auto-loan': AutoLoanPage,
};

type ProductId = keyof typeof detailPages;

export default function ProductsPage({
  initialCategory = 'all',
}: ProductsPageProps) {
  const [activeCategory, setActiveCategory] = useState<Category>(initialCategory);
  const [selectedProduct, setSelectedProduct] = useState<ProductId | null>(null);

  useEffect(() => {
    setActiveCategory(initialCategory);
    setSelectedProduct(null);
  }, [initialCategory]);

  if (selectedProduct) {
    const DetailPage = detailPages[selectedProduct];

    return (
      <DetailPage onBack={() => setSelectedProduct(null)} />
    );
  }

  const filteredProducts = productItems.filter((product) => (
    activeCategory === 'all' || product.category === activeCategory
  ));

  return (
    <div className="products-page">

      <section className="products-intro">
        <span className="products-eyebrow">ВОЗМОЖНОСТИ ЛОКО-БАНКА</span>
        <h1>Продукты банка</h1>
        <p>
          Выберите подходящий продукт для накопления,
          повседневных расходов или решения финансовых задач.
        </p>
      </section>

      <div className="products-categories">
        <button
          className={activeCategory === 'all' ? 'selected' : ''}
          onClick={() => setActiveCategory('all')}
        >
          Все продукты
        </button>
        <button
          className={activeCategory === 'savings' ? 'selected' : ''}
          onClick={() => setActiveCategory('savings')}
        >
          Сбережения
        </button>
        <button
          className={activeCategory === 'credits' ? 'selected' : ''}
          onClick={() => setActiveCategory('credits')}
        >
          Кредиты
        </button>
      </div>

      <span className="products-count">
        Предложений: {filteredProducts.length}
      </span>

      <div className="products-list">
        {filteredProducts.map((product) => {
          const Icon = product.icon;

          return (
            <button
              className="product-list-item"
              key={product.id}
              onClick={() => setSelectedProduct(product.id)}
            >
              <div className="product-list-icon">
                <Icon size={25} />
              </div>

              <div className="product-list-text">
                <span>
                  {product.category === 'savings' ? 'СБЕРЕЖЕНИЯ' : 'КРЕДИТОВАНИЕ'}
                </span>
                <h2>{product.name}</h2>
                <p>{product.subtitle}</p>
              </div>

              <ArrowRight size={19} className="product-list-arrow" />
            </button>
          );
        })}
      </div>

      <div className="products-catalog-note">
        Условия и доступность продуктов могут меняться.
        Актуальная информация представлена на официальном сайте банка.
      </div>
    </div>
  );
}
