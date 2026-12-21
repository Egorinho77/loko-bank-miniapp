
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';

import './ProductDetail.css';

export interface ProductInfo {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  category: 'savings' | 'credits';
  icon: string;
  color: 'blue' | 'dark' | 'light';
  features: string[];
  conditions: string[];
  url: string;
}

interface ProductDetailProps {
  product: ProductInfo;
  onBack: () => void;
}

export default function ProductDetail({
  product,
  onBack,
}: ProductDetailProps) {
  return (
    <div className="product-detail-page">
      <button className="product-back-button" onClick={onBack}>
        <ArrowLeft size={19} />
        Назад к продуктам
      </button>

      <div className={`detail-hero ${product.color}`}>
        <span>ЛОКО-БАНК</span>
        <div className="detail-hero-icon">{product.icon}</div>
        <small>
          {product.category === 'savings' ? 'СБЕРЕЖЕНИЯ' : 'КРЕДИТОВАНИЕ'}
        </small>
      </div>

      <div className="detail-heading">
        <span className="detail-subtitle">{product.subtitle}</span>
        <h1>{product.name}</h1>
        <p>{product.description}</p>
      </div>

      <section className="detail-section">
        <h2>Преимущества продукта</h2>

        <div className="detail-features">
          {product.features.map((feature) => (
            <div className="detail-feature" key={feature}>
              <CheckCircle2 size={19} />
              <span>{feature}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="detail-section">
        <h2>Основные условия</h2>

        <div className="detail-conditions">
          {product.conditions.map((condition) => (
            <div className="detail-condition" key={condition}>
              {condition}
            </div>
          ))}
        </div>
      </section>

      <div className="detail-info-note">
        <ShieldCheck size={21} />
        <p>
          Окончательные условия, процентные ставки и возможность оформления
          определяются банком. Перед оформлением ознакомьтесь с документами
          на официальном сайте.
        </p>
      </div>

      <a
        className="detail-official-button"
        href={product.url}
        target="_blank"
        rel="noopener noreferrer"
      >
        Перейти на сайт Локо-Банка
        <ArrowUpRight size={19} />
      </a>
    </div>
  );
}
