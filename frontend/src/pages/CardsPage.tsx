
import {
  CreditCard,
  Smartphone,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

import './CardsPage.css';

const cards = [
  {
    id: 1,
    name: 'ЛокоЯрко МИР',
    type: 'Дебетовая карта',
    description: 'Карта с кешбэком за покупки и участием в программе лояльности МИР.',
    benefit: 'Кешбэк до 30%',
    icon: CreditCard,
    color: 'blue',
    url: 'https://www.lockobank.ru/personal/karty/mir/',
  },
  {
    id: 2,
    name: 'ЛокоЯрко',
    type: 'Дебетовая карта',
    description: 'Повседневная карта для покупок, переводов и управления финансами.',
    benefit: 'Переводы до 100 000 ₽ без комиссии',
    icon: CreditCard,
    color: 'dark',
    url: 'https://www.lockobank.ru/personal/karty/lokoyarko/',
  },
  {
    id: 3,
    name: 'Цифровая карта Локо',
    type: 'Виртуальная дебетовая карта',
    description: 'Цифровая карта для использования без пластикового носителя.',
    benefit: 'Кешбэк до 30% по программе МИР',
    icon: Smartphone,
    color: 'light',
    url: 'https://www.lockobank.ru/personal/karty/debetovye/',
  },
];

export default function CardsPage() {
  return (
    <div className="cards-page">
      <div className="cards-intro">
        <span className="cards-eyebrow">КАРТЫ ЛОКО-БАНКА</span>
        <h1>Банковские карты</h1>
        <p>
          Выберите карту, которая подходит
          для ваших повседневных задач.
        </p>
      </div>

      <div className="cards-list">
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <article className="bank-card-item" key={card.id}>
              <div className={`bank-card-visual ${card.color}`}>
                <div className="bank-card-top">
                  <span>ЛОКО-БАНК</span>
                  <Icon size={25} />
                </div>

                <div className="bank-card-chip" />

                <div className="bank-card-bottom">
                  <strong>{card.name}</strong>
                  <span>МИР</span>
                </div>
              </div>

              <div className="bank-card-info">
                <span className="bank-card-type">{card.type}</span>
                <h2>{card.name}</h2>
                <p>{card.description}</p>

                <div className="bank-card-benefit">
                  <CheckCircle2 size={17} />
                  <span>{card.benefit}</span>
                </div>

                <a
                  className="bank-card-link"
                  href={card.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Подробнее об условиях
                  <ArrowRight size={17} />
                </a>
              </div>
            </article>
          );
        })}
      </div>

      <div className="cards-disclaimer">
        <p>
          Информация носит ознакомительный характер.
          Актуальные тарифы, комиссии и условия обслуживания
          уточняйте на официальном сайте Локо-Банка.
        </p>
      </div>
    </div>
  );
}
