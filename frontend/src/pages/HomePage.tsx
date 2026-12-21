
import {
  ArrowRight,
  CreditCard,
  PiggyBank,
  Wallet,
  RefreshCw,
  MapPin,
  MessageCircle,
  Calculator,
  ChevronRight,
} from 'lucide-react';

import './HomePage.css';

export type ProductCategory = 'all' | 'savings' | 'credits';

interface HomePageProps {
  onNavigate: (
    tab: 'home' | 'cards' | 'products' | 'assistant' | 'offices' | 'currency',
    category?: ProductCategory
  ) => void;
}

const products = [
  {
    title: 'Банковские карты',
    description: 'Кешбэк и удобные платежи',
    icon: CreditCard,
    tab: 'cards' as const,
  },
  {
    title: 'Вклады и накопления',
    description: 'Сбережения для ваших целей',
    icon: PiggyBank,
    tab: 'products' as const,
    category: 'savings' as const,
  },
  {
    title: 'Кредиты',
    description: 'Финансирование на разные цели',
    icon: Wallet,
    tab: 'products' as const,
    category: 'credits' as const,
  },
  {
    title: 'Обмен валют',
    description: 'Курсы и конвертация валют',
    icon: RefreshCw,
    tab: 'currency' as const,
    category: 'all' as const,
  },
];

export default function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="home-page">
      <header className="home-topbar">
        <div className="home-brand">
          <div className="home-logo">Л</div>
          <span>ЛОКО-БАНК</span>
        </div>
      </header>

      <section className="hero-section">
        <div className="hero-text">
          <span className="hero-eyebrow">ЛОКО-БАНК</span>

          <h1>
            Финансовые решения
            <br />
            для ваших целей
          </h1>

          <p>
            Выбирайте подходящие продукты,
            управляйте финансами и получайте
            ответы на свои вопросы.
          </p>

          <button
            className="hero-button"
            onClick={() => onNavigate('products', 'all')}
          >
            Выбрать продукт
            <ArrowRight size={18} />
          </button>
        </div>

        <div className="hero-decoration">
          <div className="hero-circle circle-one" />
          <div className="hero-circle circle-two" />
          <div className="hero-card-illustration">
            <div className="illustration-chip" />
            <div className="illustration-line" />
            <span>LOKO</span>
          </div>
        </div>
      </section>

      <section className="home-products">
        <div className="home-section-heading">
          <div>
            <span className="section-eyebrow">ВОЗМОЖНОСТИ БАНКА</span>
            <h2>Предложения для вас</h2>
          </div>

          <button onClick={() => onNavigate('products', 'all')}>
            Все продукты <ChevronRight size={17} />
          </button>
        </div>

        <div className="product-grid">
          {products.map((product) => {
            const Icon = product.icon;

            return (
              <button
                className="product-tile"
                key={product.title}
                onClick={() => {
                  if (product.tab === 'cards' || product.tab === 'currency') {
                    onNavigate(product.tab);
                  } else {
                    onNavigate('products', product.category);
                  }
                }}
              >
                <div className="product-tile-icon">
                  <Icon size={25} />
                </div>

                <div className="product-tile-text">
                  <h3>{product.title}</h3>
                  <p>{product.description}</p>
                </div>

                <ArrowRight size={18} className="tile-arrow" />
              </button>
            );
          })}
        </div>
      </section>

      <section className="calculator-banner">
        <div className="calculator-icon">
          <Calculator size={27} />
        </div>

        <div className="calculator-content">
          <span>ПЛАНИРУЙТЕ ФИНАНСЫ</span>
          <h2>Рассчитайте свою выгоду</h2>
          <p>
            Подберите вклад или рассчитайте
            примерный платёж по кредиту.
          </p>
          <button onClick={() => onNavigate('products', 'all')}>
            Перейти к продуктам <ArrowRight size={16} />
          </button>
        </div>
      </section>

      <section className="home-extra">
        <button
          className="extra-tile"
          onClick={() => onNavigate('currency')}
        >
          <RefreshCw size={23} />
          <span>
            <strong>Курсы валют</strong>
            <small>Информация об обмене</small>
          </span>
          <ChevronRight size={18} />
        </button>

        <button
          className="extra-tile"
          onClick={() => onNavigate('offices')}
        >
          <MapPin size={23} />
          <span>
            <strong>Отделения и банкоматы</strong>
            <small>Найдите ближайший офис</small>
          </span>
          <ChevronRight size={18} />
        </button>
      </section>

      <section className="ai-banner">
        <div className="ai-banner-icon">
          <MessageCircle size={27} />
        </div>

        <div className="ai-banner-content">
          <span>ВАШ ЦИФРОВОЙ ПОМОЩНИК</span>
          <h2>Есть вопросы о банке?</h2>
          <p>
            ИИ-консультант поможет разобраться
            в продуктах и услугах Локо-Банка.
          </p>

          <button onClick={() => onNavigate('assistant')}>
            Задать вопрос <ArrowRight size={17} />
          </button>
        </div>
      </section>

      <footer className="home-footer">
        <strong>ЛОКО-БАНК</strong>
        <p>Информационный сервис для клиентов банка.</p>
      </footer>
    </div>
  );
}
