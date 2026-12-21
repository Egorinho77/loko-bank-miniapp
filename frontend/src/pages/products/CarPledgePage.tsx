
import ProductDetail from './ProductDetail';

export default function CarPledgePage({ onBack }: { onBack: () => void }) {
  return (
    <ProductDetail
      onBack={onBack}
      product={{
        id: 'car-pledge',
        name: 'Кредит под залог автомобиля',
        subtitle: 'Кредит с обеспечением автомобилем',
        description: 'Получение денежных средств под залог автомобиля. Автомобиль остаётся у владельца.',
        category: 'credits',
        icon: '🚗',
        color: 'blue',
        features: [
          'Автомобиль остаётся у владельца',
          'Возможность досрочного погашения',
          'Без ограничений и комиссий за досрочное погашение',
          'Оформление по условиям банка',
        ],
        conditions: [
          'Сумма: до 10 млн ₽',
          'Срок: до 7 лет',
          'ПТС остаётся у владельца',
          'Требования к автомобилю уточняются банком',
        ],
        url: 'https://www.lockobank.ru/personal/kredit/',
      }}
    />
  );
}
